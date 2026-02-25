import React, { useState } from "react";
import axios from "axios";
import { FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Login = ({ onClose, switchToRegister, onLoginSuccess }) => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async () => {
  try {
    if (!formData.username || !formData.password) {
      alert("All fields are required");
      return;
    }

    setLoading(true);

    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      formData
    );

    // Save data
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);
    localStorage.setItem("name", res.data.name || formData.username);

    alert("Login Successful");

    // 🔥 IMPORTANT — Update Layout State Immediately
    if (onLoginSuccess) {
      onLoginSuccess();
    }

    // Redirect based on role
    switch (res.data.role) {
      case "MANAGER":
        navigate("/manager-dashboard");
        break;

      case "SALES_LEAD":
        navigate("/sales-dashboard");
        break;

      case "PRODUCT_LEAD":
        navigate("/product-lead-dashboard");
        break;

      default:
        navigate("/shop");
    }

  } catch (err) {
    alert(err.response?.data?.message || "Login Failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <FaTimes className="close-btn" onClick={onClose} />
        <h2>Login</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p>
          Don't have account?
          <span
            onClick={switchToRegister}
            style={{ color: "blue", cursor: "pointer", marginLeft: "5px" }}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;