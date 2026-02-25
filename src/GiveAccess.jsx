import React, { useState } from "react";
import "./GiveAccess.css";

const GiveAccess = ({ onClose }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    const regex = /^[0-9]{6}$/;

    // ===== VALIDATIONS =====
    if (!regex.test(username)) {
      alert("Username must be exactly 6 digits");
      return;
    }

   if (!username.startsWith("21") && !username.startsWith("24")) {
  alert("Username must start with 21 (Sales) or 24 (Product)");
  return;
}

    if (!password.trim()) {
      alert("Password is required");
      return;
    }

    try {
      setLoading(true);

      // ===== GET MANAGER TOKEN =====
      const token = localStorage.getItem("token");

      if (!token) {
        alert("You are not logged in as Manager");
        setLoading(false);
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/manager/create-lead",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
         body: JSON.stringify({ username, password })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Something went wrong");
        setLoading(false);
        return;
      }

      alert(data.message || "Lead Created Successfully");

      setUsername("");
      setPassword("");

      if (onClose) onClose();

    } catch (error) {
      console.error("Create Lead Error:", error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="access-modal">

        <span className="close-btn" onClick={onClose}>
          ✖
        </span>

        <h2>Give Access</h2>

        <input
          type="text"
          placeholder="Enter 6 Digit Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          maxLength="6"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleCreate} disabled={loading}>
          {loading ? "Creating..." : "Create Access"}
        </button>

        <div className="hint-text">
          <p>21**** → Sales Lead</p>
          <p>24**** → Product Lead</p>
        </div>

      </div>
    </div>
  );
};

export default GiveAccess;