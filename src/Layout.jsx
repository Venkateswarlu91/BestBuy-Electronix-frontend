import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import "./Layout.css";

const Layout = () => {
  const navigate = useNavigate();

  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [customerName, setCustomerName] = useState("");

  // ✅ Sync name from localStorage on page refresh
  useEffect(() => {
    const name = localStorage.getItem("name");
    if (name) {
      setCustomerName(name);
    }
  }, []);

  // ✅ Listen for Login Trigger (from ProtectedRoute or Home)
  useEffect(() => {
    const openLoginModal = () => {
      setShowLogin(true);
    };

    window.addEventListener("openLogin", openLoginModal);

    return () => {
      window.removeEventListener("openLogin", openLoginModal);
    };
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setCustomerName("");
    navigate("/");
  };

  const handleLoginSuccess = () => {
    const name = localStorage.getItem("name");
    if (name) setCustomerName(name);
    setShowLogin(false);
  };

  const handleRegisterSuccess = () => {
    const name = localStorage.getItem("name");
    if (name) setCustomerName(name);
    setShowRegister(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2
          className="logo"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          BestBuy Electronix
        </h2>

        <div className="nav-buttons">
          {customerName ? (
            <>
              <span className="username">Welcome, {customerName}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => setShowLogin(true)}>Login</button>
              <button onClick={() => setShowRegister(true)}>Register</button>
            </>
          )}
        </div>
      </nav>

      <Outlet />

      {/* LOGIN MODAL */}
      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          switchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* REGISTER MODAL */}
      {showRegister && (
        <Register
          onClose={() => setShowRegister(false)}
          switchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
          onRegisterSuccess={handleRegisterSuccess}
        />
      )}
    </>
  );
};

export default Layout;