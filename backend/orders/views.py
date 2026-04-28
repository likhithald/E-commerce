from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from decimal import Decimal

from .models import Order, OrderItem
from cart.models import CartItem


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def place_order(request):
    user = request.user
    cart_items = CartItem.objects.filter(user=user)

    if not cart_items.exists():
        return Response({"error": "Cart is empty"}, status=400)

    subtotal = Decimal("0.00")

    for item in cart_items:
        price = Decimal(str(item.product.price))
        subtotal += price * item.quantity

    tax = subtotal * Decimal("0.05")
    total = subtotal + tax

    order = Order.objects.create(
        user=user,
        total_price=total
    )

    for item in cart_items:
        OrderItem.objects.create(
            order=order,
            product=item.product,
            quantity=item.quantity,
            price=Decimal(str(item.product.price))
        )

    cart_items.delete()

    return Response({
        "message": "Order placed successfully",
        "order_id": order.id,
        "total": str(total)
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_orders(request):
    user = request.user
    orders = Order.objects.filter(user=user).order_by("-created_at")

    data = []

    for order in orders:
        items = []
        for item in order.items.all():
            items.append({
                "product": item.product.name,
                "quantity": item.quantity,
                "price": str(item.price)
            })

        data.append({
            "id": order.id,
            "total": str(order.total_price),
            "created_at": order.created_at,
            "items": items
        })

    return Response(data)
