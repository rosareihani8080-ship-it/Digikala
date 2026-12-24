#پل ارتباطی میام جنگو و وب سرور 
"""
WSGI config for config project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.1/howto/deployment/wsgi/
"""

import os

from django.core.wsgi import get_wsgi_application   #تابعی که خود از جنگو  که اپلیکیشن را می سازد WSGI 

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings') # مسخص کردن تنظیمات پرئژه برای جنگو

application = get_wsgi_application()
