import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ShippingForm from "./ShippingForm";
import DeliveryMethod from "./DeliveryMethod";
import PaymentSection from "./PaymentSection";

function CheckoutPage({ cartItems, onClearCart }) {
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [shippingData, setShippingData] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: ""
  });
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: ""
  });

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );
  const shippingCost = deliveryMethod === "express" ? 10 : 0;
  const total = subtotal + shippingCost;

  const hasRequiredAddress =
    shippingData.fullName &&
    shippingData.address &&
    shippingData.city &&
    shippingData.postalCode;
  const hasRequiredPayment =
    paymentData.cardNumber && paymentData.expiryDate && paymentData.cvv;

  const isPlaceOrderDisabled =
    !cartItems.length || !hasRequiredAddress || !hasRequiredPayment;

  const updateShippingField = (field, value) => {
    setShippingData((prev) => ({ ...prev, [field]: value }));
  };

  const updatePaymentField = (field, value) => {
    setPaymentData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = () => {
    if (isPlaceOrderDisabled) return;
    onClearCart();
    setOrderPlaced(true);
  };

  if (!cartItems.length && !orderPlaced) {
    return (
      <div className="checkout checkout-empty">
        <div className="shipping-form">
          <h3>No items in checkout</h3>
          <p>Add items to your bag first, then select your delivery option.</p>
          <Link className="empty-link" to="/cart">
            Go to Cart
          </Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="checkout checkout-empty">
        <div className="shipping-form">
          <h3>Order confirmed</h3>
          <p>
            Your order has been placed with{" "}
            {deliveryMethod === "express" ? "Express Delivery." : "Standard Delivery."}
          </p>
          <Link className="empty-link" to="/">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div>
        <ShippingForm formData={shippingData} onFieldChange={updateShippingField} />
        <DeliveryMethod value={deliveryMethod} onChange={setDeliveryMethod} />
      </div>
      <div className="payment-wrap">
        <PaymentSection
          paymentData={paymentData}
          onFieldChange={updatePaymentField}
          total={total}
          onPlaceOrder={handlePlaceOrder}
          disabled={isPlaceOrderDisabled}
        />
        <div className="order-summary checkout-summary">
          <h3>Checkout Summary</h3>
          <p>Subtotal: ${subtotal}</p>
          <p>Delivery: ${shippingCost}</p>
          <h4>Total: ${total}</h4>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
