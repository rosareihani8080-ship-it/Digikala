from django.contrib import admin
from django.urls import path
from django.http import JsonResponse
from django.urls import path, include

def home(request):
    return JsonResponse({"status": "ok", "message": "Digikala API is running"})

from .views import (
    products_api,
    comments_api,
    product_comments_api,
    dashboard_stats_api,
    
)

urlpatterns = [
    path("", home),
    path("admin/", admin.site.urls),
    path("api/products/", products_api),
    path("api/comments/", comments_api),
    path("api/products/<int:product_id>/comments/", product_comments_api),
    path("api/dashboard-stats/", dashboard_stats_api),
    path("api/chat/", include("chat.urls")),
   ] 