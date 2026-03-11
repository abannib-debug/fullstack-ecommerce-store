import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart(){

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart
  } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum,item)=>sum + item.price * item.quantity,
    0
  );

  return(
    <div className="cart-container">

      <h1>Cart</h1>

      {cartItems.map(item => (

        <div key={item.id} className="cart-item">

          <div className="cart-info">
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <p>Quantity: {item.quantity}</p>
          </div>

          <div className="cart-buttons">

            <button onClick={()=>increaseQuantity(item.id)}>
              +
            </button>

            <button onClick={()=>decreaseQuantity(item.id)}>
              -
            </button>

            <button onClick={()=>removeFromCart(item.id)}>
              Remove
            </button>

          </div>

        </div>

      ))}

      <div className="cart-total">

        <h2>Total: ${total.toFixed(2)}</h2>

        <div className="cart-actions">

          <Link to="/checkout">
            <button>Proceed to Checkout</button>
          </Link>

          <button onClick={clearCart}>
            Clear Cart
          </button>

        </div>

      </div>

    </div>
  )
}