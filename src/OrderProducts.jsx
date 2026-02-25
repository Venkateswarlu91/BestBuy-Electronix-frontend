import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./OrderProducts.css";

const OrderProducts = () => {
  const navigate = useNavigate();

  // ✅ Load cart from localStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // ✅ Save cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ Remove item
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  // ✅ Subtotal
  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  // ✅ 18% Tax
  const TAX_RATE = 0.18;
  const taxAmount = subtotal * TAX_RATE;

  // ✅ Final total
  const totalAmount = subtotal + taxAmount;

  const handleBookNow = async () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      // ✅ SEND ONLY SAFE DATA
      const formattedProducts = cart.map((item) => ({
        _id: item._id, // 🔥 Important fix
        productId: item.productId || null,
        quantity: Number(item.quantity || 1)
      }));

      const res = await fetch("http://localhost:5000/api/orders/place", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ products: formattedProducts })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to book order");
        return;
      }

      alert("Order booked successfully!");
      setCart([]);
      localStorage.removeItem("cart");
      navigate("/my-orders");

    } catch (err) {
      console.error(err);
      alert("Server error while booking order");
    }
  };

  return (
    <div className="order-container">
      <h2>Your Cart</h2>

      {/* View Orders Button */}
      <button
        style={{ marginBottom: "15px" }}
        onClick={() => navigate("/my-orders")}
      >
        View My Ordered Products Status
      </button>

      {cart.length === 0 ? (
        <p className="empty-msg">Your cart is empty</p>
      ) : (
        <>
          <div className="order-list">
            {cart.map((item) => (
              <div className="order-card" key={item._id}>
                <img src={item.image} alt={item.name} />
                <div className="order-info">
                  <h4>{item.name}</h4>
                  <p>Category: {item.category || "General"}</p>
                  <p>Price: ₹{item.price}</p>
                  <p>Quantity: {item.quantity || 1}</p>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="order-summary">
            <h3>Subtotal: ₹{subtotal.toFixed(2)}</h3>
            <h3>Tax (18%): ₹{taxAmount.toFixed(2)}</h3>
            <h2>Total Amount (Including Tax): ₹{totalAmount.toFixed(2)}</h2>

            <button className="checkout-btn" onClick={handleBookNow}>
              Book Now
            </button>
          </div>
        </>
      )}

      <button className="back-btn" onClick={() => navigate("/shop")}>
        Back to Shop
      </button>
    </div>
  );
};

export default OrderProducts;