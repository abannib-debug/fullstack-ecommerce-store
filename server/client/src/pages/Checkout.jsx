import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cartItems, clearCart } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert("Order placed successfully!");
    clearCart();
  };

  return (
    <div className="checkout-container">
      <div className="checkout-card">
        <h1>Checkout</h1>

        {cartItems.length === 0 ? (
          <p className="empty-message">Your cart is empty</p>
        ) : (
          <>
            <div className="checkout-items">
              {cartItems.map((item) => (
                <div key={item.id} className="checkout-item">
                  <div>
                    <h3>{item.title}</h3>
                    <p>Quantity: {item.quantity}</p>
                  </div>

                  <p className="checkout-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="checkout-total">
              <h2>Total</h2>
              <h2>${total.toFixed(2)}</h2>
            </div>

            <button onClick={handleCheckout} className="checkout-btn">
              Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}