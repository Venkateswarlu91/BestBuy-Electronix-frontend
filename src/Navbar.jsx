import React from "react";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Navbar = ({ username, onLoginClick, onLogout }) => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo" onClick={() => navigate("/")}>
        CeramicShop
      </div>

      {/* Menu Links */}
      <ul className="nav-links">
        <li onClick={() => navigate("/")}>HOME</li>
        <li>ABOUT</li>
        <li onClick={() => navigate("/products")}>SHOP</li>
        <li>CONTACT</li>
      </ul>

      {/* Right Section */}
      <div className="nav-right">

        {!username ? (
          <div className="login-btn" onClick={onLoginClick}>
            <FaUser />
            <span>Login</span>
          </div>
        ) : (
          <>
            <div className="login-btn">
              <FaUser />
              <span>Welcome, {username}</span>
            </div>

            <button
              style={{
                marginLeft: "10px",
                padding: "5px 10px",
                cursor: "pointer"
              }}
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        )}

        <div className="cart">
          <FaShoppingCart />
          <span className="cart-count">0</span>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;