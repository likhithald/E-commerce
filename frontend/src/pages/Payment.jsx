import { useState } from "react";
import { placeOrder } from "../api/orders";
import { useNavigate } from "react-router-dom";

function Payment() {
  const [method, setMethod] = useState("cod");
  const navigate = useNavigate();

  async function handlePayment() {
    try {
      await placeOrder();
      navigate("/order-success");
    } catch {
      alert("Payment failed");
    }
  }

  return (
    <div className="container">
      <form>
        <h2>Select Payment Method</h2>

        <div className="radio-group">
          <label className="radio-option">
            <input
              type="radio"
              checked={method === "cod"}
              onChange={() => setMethod("cod")}
            />
            Cash on Delivery
          </label>

          <label className="radio-option">
            <input
              type="radio"
              checked={method === "upi"}
              onChange={() => setMethod("upi")}
            />
            UPI
          </label>

          <label className="radio-option">
            <input
              type="radio"
              checked={method === "card"}
              onChange={() => setMethod("card")}
            />
            Card
          </label>
        </div>

        <button
          type="button"
          className="mt-20"
          style={{ width: "100%" }}
          onClick={handlePayment}
        >
          Pay & Place Order
        </button>
      </form>
    </div>
  );
}

export default Payment;
