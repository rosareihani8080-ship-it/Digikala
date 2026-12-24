from django.shortcuts import render

# Create your views here.
import json
import os
import requests
from pathlib import Path

from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

from .models import ChatUser, Conversation, Message


# ---------------------------------------------------------------
# تنظیمات چت‌بات: خواندن آدرس و رمز n8n از فایل .env
# فایل .env باید کنار manage.py باشد (src/backend/.env)
# ---------------------------------------------------------------
def load_env_file():
    env_path = Path(__file__).resolve().parent.parent / ".env"
    if not env_path.exists():
        return
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


load_env_file()

N8N_CHAT_URL = os.environ.get("N8N_CHAT_URL")
N8N_CHAT_KEY = os.environ.get("N8N_CHAT_KEY")

MAX_QUESTION_LENGTH = 500   # حداکثر طول سوال
RATE_LIMIT = 10             # حداکثر سوال در دقیقه برای هر کاربر
MAX_MESSAGES_PER_USER = 200   # سقف پیام‌های ذخیره‌شده برای هر کاربر

# ---------------------------------------------------------------
# چت‌بات: فرانت سوال را به اینجا می‌فرستد و بک‌اند آن را با رمز به n8n می‌رساند
# سوال و جواب در دیتابیس chathistory ذخیره می‌شوند (نه localStorage)
# ---------------------------------------------------------------
def is_rate_limited(ip):
    key = f"chat_rate:{ip}"
    cache.add(key, 0, 60)        # اگر کلید نیست بساز، ۶۰ ثانیه عمر
    count = cache.incr(key)      # یکی اضافه کن
    return count > RATE_LIMIT


@csrf_exempt
@require_POST
def chat_api(request):
    if not N8N_CHAT_URL or not N8N_CHAT_KEY:
        return JsonResponse({"error": "chat is not configured"}, status=500)

    try:
        body = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "invalid json"}, status=400)

    question = str(body.get("chatInput", "")).strip()
    email = str(body.get("email", "")).strip().lower()
    conversation_id = body.get("conversationId")   # اگر نباشد چت جدید ساخته می‌شود

    if not question or not email:
        return JsonResponse({"error": "missing fields"}, status=400)
    if len(question) > MAX_QUESTION_LENGTH or len(email) > 254:
        return JsonResponse({"error": "input too long"}, status=400)
    try:
        validate_email(email)
    except ValidationError:
        return JsonResponse({"error": "invalid email"}, status=400)

    ip = request.META.get("REMOTE_ADDR", "unknown")
    if is_rate_limited(ip):
        return JsonResponse({"error": "too many requests"}, status=429)

    # کاربر را پیدا کن یا بساز (هر ایمیل یک id جدا)
    user, _ = ChatUser.objects.get_or_create(email=email) 

    used = Message.objects.filter(conversation__user=user).count()
    if used >= MAX_MESSAGES_PER_USER:
        return JsonResponse(
            {"error": "storage full", "used": used, "limit": MAX_MESSAGES_PER_USER},
            status=403,
        )

    # چت را پیدا کن یا بساز (فقط چت‌های خودِ همین کاربر)
    created_now = False   # آیا همین الان یک چت جدید ساختیم؟
    if conversation_id:
        conversation = Conversation.objects.filter(id=conversation_id, user=user).first()
        if conversation is None:
            return JsonResponse({"error": "conversation not found"}, status=404)
    else:
        conversation = Conversation.objects.create(user=user, title=question[:50])
        created_now = True
    try:
        r = requests.post(
            N8N_CHAT_URL,
            json={"sessionId": f"conv-{conversation.id}", "chatInput": question},
            headers={"X-Chat-Key": N8N_CHAT_KEY},
            timeout=90,
        )
        r.raise_for_status()
        data = r.json()
    except (requests.RequestException, ValueError):
        if created_now:
            conversation.delete()   # چت جدیدِ بدون پیام را نگه نمی‌داریم
        return JsonResponse({"error": "chat service unavailable"}, status=502)

    answer = data.get("output", "")

    # بعد از جواب n8n ذخیره می‌کنیم تا سوالِ بدون جواب در تاریخچه نماند
    Message.objects.create(conversation=conversation, role="user", content=question)
    Message.objects.create(conversation=conversation, role="assistant", content=answer)
    conversation.save()   # updated_at را به‌روز می‌کند

    return JsonResponse({
        "output": answer,
        "conversationId": conversation.id,
        "used": used + 2,                      # دو پیامی که همین الان ذخیره شد
        "limit": MAX_MESSAGES_PER_USER,
    })


# ---------------------------------------------------------------
# تاریخچه: لیست چت‌های یک کاربر
# GET /api/chat/conversations/?email=...
# ---------------------------------------------------------------
def conversations_api(request):
    email = request.GET.get("email", "").strip().lower()
    if not email:
        return JsonResponse({"error": "missing email"}, status=400)

    user = ChatUser.objects.filter(email=email).first()
    if user is None:
        return JsonResponse({"results": []})

    conversations = Conversation.objects.filter(user=user).order_by("-updated_at")

    data = []
    for c in conversations:
        data.append({
            "id": c.id,
            "title": c.title,
            "updated_at": c.updated_at.isoformat(),
        })

    return JsonResponse({"results": data})


# ---------------------------------------------------------------
# تاریخچه: پیام‌های یک چت
# GET /api/chat/conversations/<id>/?email=...
# ---------------------------------------------------------------
@csrf_exempt
def messages_api(request, conversation_id):
    email = request.GET.get("email", "").strip().lower()
    if not email:
        return JsonResponse({"error": "missing email"}, status=400)

    user = ChatUser.objects.filter(email=email).first()
    if user is None:
        return JsonResponse({"error": "not found"}, status=404)

    # شرط user مهم است: کاربر فقط چت‌های خودش را می‌بیند
    conversation = Conversation.objects.filter(id=conversation_id, user=user).first()
    if conversation is None:
        return JsonResponse({"error": "not found"}, status=404)

    if request.method == "DELETE":
        conversation.delete()
        return JsonResponse({"ok": True})
    if request.method == "PATCH":
        try:
            body = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({"error": "invalid json"}, status=400)

        title = str(body.get("title", "")).strip()[:60]
        if not title:
            return JsonResponse({"error": "empty title"}, status=400)

        conversation.title = title
        conversation.save(update_fields=["title"])
        return JsonResponse({"ok": True, "title": title})

    data = []
    for m in conversation.messages.order_by("id"):
        data.append({
            "role": m.role,
            "content": m.content,
            "created_at": m.created_at.isoformat(),
        })

    return JsonResponse({
        "id": conversation.id,
        "title": conversation.title,
        "results": data,
    })