import { useNavigate } from "react-router-dom";

function OrderSummary({ subtotal, itemCount }) {
  const navigate = useNavigate();

  return (
    <div className="order-summary">
      <h3>Order Summary</h3>
      <p>{itemCount} item(s)</p>
      <p>Subtotal: ${subtotal}</p>
      <p>Shipping: Calculated at checkout</p>
      <h4>Total: ${subtotal}</h4>
      <input placeholder="Promo code" />
      <button onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
    </div>
  );
}

export default OrderSummary;
