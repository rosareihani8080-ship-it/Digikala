from django.urls import path

from .views import (
    products_api,
    comments_api,
    product_comments_api,
    dashboard_stats_api,
)

urlpatterns = [
    path("products/", products_api),
    path("comments/", comments_api),
    path(
        "products/<int:product_id>/comments/",
        product_comments_api,
    ),
    path("dashboard-stats/", dashboard_stats_api),
]