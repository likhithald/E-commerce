import { useNavigate } from "react-router-dom";

function Cart({ cart, increaseQuantity, decreaseQuantity }) {
  const navigate = useNavigate();

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Your cart is empty</h2>;
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  return (
    <div style={{ maxWidth: "900px", margin: "auto" }}>
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.product.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <img
            src={item.product.image}
            alt={item.product.name}
            width="120"
          />

          <div style={{ flex: 1 }}>
            <h3>{item.product.name}</h3>
            <p>₹{item.product.price}</p>

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => decreaseQuantity(item.product.id)}>
                −
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => increaseQuantity(item.product.id)}>
                +
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* PAYMENT SECTION */}
      <div
        style={{
          borderTop: "2px solid #ccc",
          paddingTop: "20px",
          marginTop: "30px",
          textAlign: "right",
        }}
      >
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <p>Tax (5%): ₹{tax.toFixed(2)}</p>
        <h3>Total: ₹{total.toFixed(2)}</h3>

        <button
          style={{
            marginTop: "15px",
            padding: "12px 25px",
            fontSize: "16px",
            backgroundColor: "#0d6efd",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
          onClick={() => navigate("/checkout")}
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}

export default Cart;
