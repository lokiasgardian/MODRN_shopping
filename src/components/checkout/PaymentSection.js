function PaymentSection({
  paymentData,
  onFieldChange,
  total,
  onPlaceOrder,
  disabled
}) {
  return (
    <div className="payment">
      <h3>Payment</h3>
      <input
        placeholder="Card Number"
        value={paymentData.cardNumber}
        onChange={(e) => onFieldChange("cardNumber", e.target.value)}
      />
      <div className="field-row">
        <input
          placeholder="Expiry Date"
          value={paymentData.expiryDate}
          onChange={(e) => onFieldChange("expiryDate", e.target.value)}
        />
        <input
          placeholder="CVV"
          value={paymentData.cvv}
          onChange={(e) => onFieldChange("cvv", e.target.value)}
        />
      </div>
      <button disabled={disabled} onClick={onPlaceOrder}>
        Pay ${total}
      </button>
    </div>
  );
}

export default PaymentSection;
