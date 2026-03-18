function DeliveryMethod({ value, onChange }) {
  return (
    <div className="delivery">
      <h3>Delivery Method</h3>
      <label
        className={`delivery-option ${value === "standard" ? "active" : ""}`}
      >
        <input
          type="radio"
          name="delivery"
          checked={value === "standard"}
          onChange={() => onChange("standard")}
        />
        Standard Delivery (Free)
      </label>
      <label
        className={`delivery-option ${value === "express" ? "active" : ""}`}
      >
        <input
          type="radio"
          name="delivery"
          checked={value === "express"}
          onChange={() => onChange("express")}
        />
        Express Delivery ($10)
      </label>
    </div>
  );
}

export default DeliveryMethod;
