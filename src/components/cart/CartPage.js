import { Link } from "react-router-dom";
import OrderSummary from "./OrderSummary";

function CartPage({ cartItems, onUpdateQuantity, onRemoveItem }) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!cartItems.length) {
    return (
      <div className="cart-page cart-empty">
        <div className="bag-items">
          <h2>Your shopping bag is empty</h2>
          <p>Add products to edit quantities and continue to delivery checkout.</p>
          <Link className="empty-link" to="/">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="bag-items">
        <h2>Shopping Bag</h2>
        <p>{cartItems.length} products selected and ready for checkout.</p>
        {cartItems.map((item) => (
          <div className="bag-item" key={`${item.id}-${item.size}`}>
            <div className="bag-copy">
              <h4>{item.name}</h4>
              <p>Size {item.size}</p>
              <button
                className="remove-btn"
                onClick={() => onRemoveItem(item.id, item.size)}
              >
                Remove
              </button>
            </div>
            <div className="bag-item-controls">
              <div className="qty-controls">
                <button
                  className="qty-btn"
                  onClick={() =>
                    onUpdateQuantity(item.id, item.size, item.quantity - 1)
                  }
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() =>
                    onUpdateQuantity(item.id, item.size, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>
              <strong>${item.price * item.quantity}</strong>
            </div>
          </div>
        ))}
      </div>
      <OrderSummary subtotal={subtotal} itemCount={cartItems.length} />
    </div>
  );
}

export default CartPage;
