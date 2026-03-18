function ShippingForm({ formData, onFieldChange }) {
  return (
    <div className="shipping-form">
      <h3>Shipping Address</h3>
      <input
        placeholder="Full Name"
        value={formData.fullName}
        onChange={(e) => onFieldChange("fullName", e.target.value)}
      />
      <input
        placeholder="Address"
        value={formData.address}
        onChange={(e) => onFieldChange("address", e.target.value)}
      />
      <div className="field-row">
        <input
          placeholder="City"
          value={formData.city}
          onChange={(e) => onFieldChange("city", e.target.value)}
        />
        <input
          placeholder="Postal Code"
          value={formData.postalCode}
          onChange={(e) => onFieldChange("postalCode", e.target.value)}
        />
      </div>
    </div>
  );
}

export default ShippingForm;
