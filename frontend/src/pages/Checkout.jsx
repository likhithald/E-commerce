import { useNavigate } from "react-router-dom";

function Checkout({ cart }) {
  const navigate = useNavigate();

  if (cart.length === 0) {
    return <h2>Your cart is empty</h2>;
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  function goToPayment() {
    navigate("/payment");
  }

  return (
    <div style={{ maxWidth: "800px", margin: "auto" }}>
      <h2>Checkout</h2>

      {cart.map((item) => (
        <div key={item.product.id}>
          <strong>{item.product.name}</strong> × {item.quantity} — ₹
          {item.product.price * item.quantity}
        </div>
      ))}

      <hr />

      <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
      <p>Tax (5%): ₹{tax.toFixed(2)}</p>
      <h3>Total: ₹{total.toFixed(2)}</h3>

      <button onClick={goToPayment} style={{ marginTop: "20px" }}>
        Continue to Payment
      </button>
    </div>
  );
}

export default Checkout;
