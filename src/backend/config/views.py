from django.http import JsonResponse #نوع خروجی
from django.core.paginator import Paginator  # قسمت بندی یک لیست بلند
from django.core.cache import cache
from django.db.models import  Avg

from config.models import Products, Comments


def products_api(request):
    page_number = request.GET.get("page", 1)
    page_size = request.GET.get("page_size", 20)

    search = request.GET.get("search", "").strip() # فاصله اول و اخر کلمه رو حذف میکنه 

    products = Products.objects.all()

    if search:
        products = products.filter(
            title_fa__icontains=search  #I برابره با حساس نبودن رو حرف کوچیک و بزرک
        )

    paginator = Paginator(products, page_size)
    page = paginator.get_page(page_number)

    data = []

    for product in page:
        data.append({
            "id": product.id,
            "title": product.title_fa,
            "brand": product.brand,
            "price": product.price,
            "rate": product.rate,
            "rate_cnt": product.rate_cnt,
        })

 #پاسخ نهایی
    return JsonResponse({
        "count": paginator.count,
        "total_pages": paginator.num_pages,
        "current_page": page.number,
        "page_size": int(page_size),    # تبدیل رشته به عدد
        "search": search,
        "results": data,
    })


# نظرات یک محصول خاص
def product_comments_api(request, product_id):
    page_number = request.GET.get("page", 1)
    page_size = request.GET.get("page_size", 20)

    comments = Comments.objects.filter(
        product_id=product_id
    )

    paginator = Paginator(comments, page_size)
    page = paginator.get_page(page_number)

    data = []

    for comment in page:
        data.append({
            "id": comment.id,
            "title": comment.title,
            "body": comment.body,
            "rate": comment.rate,
            "recommendation_status": comment.recommendation_status,
            "is_buyer": comment.is_buyer,
            "product_id": comment.product_id,
            "likes": comment.likes,
            "dislikes": comment.dislikes,
            "seller_title": comment.seller_title,
        })

    return JsonResponse({
        "product_id": product_id,
        "count": paginator.count,
        "total_pages": paginator.num_pages,
        "current_page": page.number,
        "page_size": int(page_size),
        "results": data,
    })


def dashboard_stats_api(request):   #محتویات رو میخونه و بعد داخل متغیر میریزه و ذخیره میکنه  
    cache_key = "dashboard_stats"
    cached_data = cache.get(cache_key)   # تلاش برای خواندن دیتا اگر منقضی شده باید NONE  میده

    if cached_data is not None:   # اگر خالی نبود دیگه کویری برنمیگرده و همینجت تموم میشه 
        return JsonResponse(cached_data)

    # تعداد کل کالاها
    total_products = Products.objects.count()

    # تعداد کل نظرات
    total_comments = Comments.objects.count()

    # نظرات مثبت
    positive_comments = Comments.objects.filter(
        recommendation_status="recommended"
    ).count()

    # نظرات منفی
    negative_comments = Comments.objects.filter(
        recommendation_status="not_recommended"
    ).count()

    # تعداد کل فروشندگان
    total_sellers = (
        Products.objects 
        .exclude(seller__isnull=True) # فر.شندگان NULL
        .exclude(seller="")   #ردیف هایی که رشته فروشندگان خالی است 
        .values("seller")
        .distinct()   # فروشندگان تکراری حذف مثلا یک فرشنده با 100 کالا رو تنها یک بار نشون بده 
        .count()
    )

    # کالاهای تقلبی
    fake_products = Products.objects.filter(
        is_fake=True
    ).count()

    # کالاهای واقعی
    real_products = Products.objects.filter(
        is_fake=False
    ).count()

    # فروشندگان موفق
    # میانگین rate کالاهای هر فروشنده >= 50
    successful_sellers = (
        Products.objects
        .exclude(seller__isnull=True)
        .exclude(seller="")
        .values("seller")
        .annotate(
            avg_rate=Avg("rate")   # میانگین امتیاز های کالای اون فروشنده 
        )
        .filter(
            avg_rate__gte=50
        )
        .count()
    )

    # فروشندگان ناموفق
    # میانگین rate کالاهای هر فروشنده < 50
    failed_sellers = (
        Products.objects
        .exclude(seller__isnull=True)
        .exclude(seller="")
        .values("seller")
        .annotate(
            avg_rate=Avg("rate")
        )
        .filter(
            avg_rate__lt=50
        )
        .count()
    )
     # تمام محاسبات تا به حال انجلم شده رو در بکند نمایش میدهد 
    data = {
        "total_products": total_products,
        "real_products": real_products,
        "fake_products": fake_products,
        "total_comments": total_comments,
        "positive_comments": positive_comments,
        "negative_comments": negative_comments,
        "total_sellers": total_sellers,
        "successful_sellers": successful_sellers,
        "failed_sellers": failed_sellers,
    }

    cache.set(
        cache_key,
        data,
        60 * 5
    )

    return JsonResponse(data)


# لیست همه‌ی نظرات (با فیلتر وضعیت و صفحه‌بندی)
def comments_api(request):
    page_number = request.GET.get("page", 1)
    page_size = min(int(request.GET.get("page_size", 20)), 100)  # حداکثر ۱۰۰ نظر در هر صفحه

    status = request.GET.get("status", "").strip()  # recommended / not_recommended

    comments = Comments.objects.all().order_by("id")

    if status in ("recommended", "not_recommended"):
        comments = comments.filter(recommendation_status=status)

    paginator = Paginator(comments, page_size)
    page = paginator.get_page(page_number)

    data = []

    for comment in page:
        data.append({
            "id": comment.id,
            "title": comment.title,
            "body": comment.body,
            "rate": comment.rate,
            "recommendation_status": comment.recommendation_status,
            "is_buyer": comment.is_buyer,
            "product_id": comment.product_id,
            "likes": comment.likes,
            "dislikes": comment.dislikes,
            "seller_title": comment.seller_title,
        })

    return JsonResponse({
        "count": paginator.count,
        "total_pages": paginator.num_pages,
        "current_page": page.number,
        "page_size": int(page_size),
        "status": status,
        "results": data,
    })