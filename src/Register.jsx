import React, { useState } from "react";
import axios from "axios";
import { FaTimes } from "react-icons/fa";

const Register = ({ onClose, switchToLogin }) => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
    dateOfBirth: "",
    mobile: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async () => {
    try {
      if (!formData.name || !formData.username || !formData.password) {
        alert("Name, Username, and Password are required");
        return;
      }

      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      alert(res.data.message || "Registration Successful");

      // ✅ Save full name to localStorage
      localStorage.setItem("name", formData.name);

      if (onClose) onClose();
      if (switchToLogin) switchToLogin();

    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <FaTimes className="close-btn" onClick={onClose} />
        <h2>Register</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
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
        <input
          type="date"
          name="dateOfBirth"
          value={formData.dateOfBirth}
          onChange={handleChange}
        />
        <input
          type="text"
          name="mobile"
          placeholder="Mobile"
          value={formData.mobile}
          onChange={handleChange}
        />

        <button onClick={handleRegister} disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        <p>
          Already have an account?
          <span
            onClick={() => {
              if (onClose) onClose();
              if (switchToLogin) switchToLogin();
            }}
            style={{ color: "blue", cursor: "pointer", marginLeft: "5px" }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;