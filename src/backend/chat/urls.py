from django.urls import path
from . import views

urlpatterns = [
    path("", views.chat_api),
    path("conversations/", views.conversations_api),
    path("conversations/<int:conversation_id>/", views.messages_api),
]