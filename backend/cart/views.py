from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from products.models import Product
from .models import CartItem


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_cart(request):
    user = request.user
    items = CartItem.objects.filter(user=user)

    cart = []
    for item in items:
        cart.append({
            "product": {
                "id": item.product.id,
                "name": item.product.name,
                "price": item.product.price,
                "image": item.product.image,
            },
            "quantity": item.quantity
        })

    return Response(cart)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def replace_cart(request):
    """
    Used ONLY ONCE after login/signup
    """
    user = request.user
    incoming_cart = request.data.get('cart', [])

    CartItem.objects.filter(user=user).delete()

    for item in incoming_cart:
        product_id = item['product']['id']
        quantity = item['quantity']

        product = Product.objects.get(id=product_id)
        CartItem.objects.create(
            user=user,
            product=product,
            quantity=quantity
        )

    return Response({"message": "Cart replaced"})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def set_cart(request):
    """
    Used for NORMAL cart updates (+ / - / delete)
    """
    user = request.user
    cart = request.data.get('cart', [])

    CartItem.objects.filter(user=user).delete()

    for item in cart:
        product_id = item['product']['id']
        quantity = item['quantity']

        product = Product.objects.get(id=product_id)
        CartItem.objects.create(
            user=user,
            product=product,
            quantity=quantity
        )

    return Response({"message": "Cart saved"})
