
from django.contrib import admin
from django.urls import path
from amitai123.views import home, member_page, staff_page, render_login, render_register, create_user, login

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', home, name='home'),
    path('member', member_page, name='member_page'),
    path('staff', staff_page, name='staff_page'),
    path('login', render_login, name='login'),
    path('register', render_register, name='register'),
    path('api/create_user', create_user, name='create_user'),
    path('api/login', login, name='login_api'),
]
