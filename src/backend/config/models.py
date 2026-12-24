  ##تعریف ساختار داده 

from django.db import models


class Products(models.Model):
    id = models.BigIntegerField(primary_key=True)
    title_fa = models.CharField(max_length=500, null=True, blank=True)
    rate = models.BigIntegerField(null=True, blank=True)
    rate_cnt = models.BigIntegerField(null=True, blank=True)
    category1 = models.CharField(max_length=500, null=True, blank=True)
    category2 = models.CharField(max_length=500, null=True, blank=True)
    brand = models.CharField(max_length=500, null=True, blank=True)
    price = models.BigIntegerField(null=True, blank=True)
    seller = models.CharField(max_length=500, null=True, blank=True)
    is_fake = models.BooleanField(null=True, blank=True)
    min_price_last_month = models.BigIntegerField(null=True, blank=True)
    sub_category = models.CharField(max_length=500, null=True, blank=True)

    class Meta:
        managed = False
        db_table = "products_clean"


class Comments(models.Model):
    id = models.BigIntegerField(primary_key=True)
    title = models.CharField(max_length=1000, null=True, blank=True)
    body = models.TextField(null=True, blank=True)
    created_at = models.CharField(max_length=100, null=True, blank=True)
    rate = models.FloatField(null=True, blank=True)
    recommendation_status = models.CharField(max_length=100, null=True, blank=True)
    is_buyer = models.BooleanField(null=True, blank=True)
    product_id = models.BigIntegerField(null=True, blank=True)
    advantages = models.TextField(null=True, blank=True)
    disadvantages = models.TextField(null=True, blank=True)
    likes = models.BigIntegerField(null=True, blank=True)
    dislikes = models.BigIntegerField(null=True, blank=True)
    seller_title = models.CharField(max_length=500, null=True, blank=True)
    seller_code = models.CharField(max_length=100, null=True, blank=True)
    true_to_size_rate = models.CharField(max_length=100, null=True, blank=True)

    class Meta:
        managed = False
        db_table = "comments_clean"