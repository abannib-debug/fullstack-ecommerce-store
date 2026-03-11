import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const { cartItems } = useContext(CartContext);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="navbar">

      <h2 className="logo">MyStore</h2>

      <div className="nav-links">

        <Link to="/">Home</Link>

       <Link to="/cart">
         Cart ({cartItems.length})
      </Link> 

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            {user.role === "admin" && (
              <Link to="/add-product">Add Product</Link>
            )}

            <span className="user-name">
              Hello, {user.name}
            </span>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

      </div>
    </div>
  );
}