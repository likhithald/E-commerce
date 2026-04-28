from django.urls import path
from .views import get_cart, replace_cart, set_cart

urlpatterns = [
    path('get/', get_cart),
    path('replace/', replace_cart),
    path('set/', set_cart),
]
