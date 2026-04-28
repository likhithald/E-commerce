import { useEffect, useState } from "react";
import { getMyOrders } from "../api/orders";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        setError("Failed to load orders");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading orders...</h2>;
  }

  if (error) {
    return (
      <h2 style={{ textAlign: "center", color: "red" }}>
        {error}
      </h2>
    );
  }

  if (orders.length === 0) {
    return <h2 style={{ textAlign: "center" }}>No orders yet</h2>;
  }

  return (
    <div style={{ maxWidth: "800px", margin: "auto" }}>
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "15px",
          }}
        >
          <h4>Order #{order.id}</h4>
          <p>Total: ₹{order.total}</p>
          <p>
            Date:{" "}
            {new Date(order.created_at).toLocaleString()}
          </p>

          <ul>
            {order.items.map((item, index) => (
              <li key={index}>
                {item.product} × {item.quantity} — ₹
                {item.price}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default OrderHistory;
