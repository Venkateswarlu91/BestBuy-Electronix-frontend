import React, { useState, useEffect } from "react";
import "./SalesDashboard.css";

const SalesDashboard = () => {
  const [orders, setOrders] = useState([]);
  const TAX_RATE = 0.18;

const fetchOrders = async () => {
  const token = localStorage.getItem("token");
  if (!token) return;

  try {
    const res = await fetch("http://localhost:5000/api/orders/sales-lead", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();

    // ✅ Sort by createdAt (latest first)
    const sortedOrders = data.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    setOrders(sortedOrders);

  } catch (err) {
    console.error(err);
  }
};

  const markProcessing = async (orderId) => {
    const token = localStorage.getItem("token");

    try {
      await fetch(
        `http://localhost:5000/api/orders/sales-lead/update-status/${orderId}`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Orders to Process</h2>

      {orders.length === 0 ? (
        <p className="empty-text">No orders available</p>
      ) : (
        orders.map((order) => {
          const subtotal = order.products.reduce(
            (total, p) =>
              total + Number(p.price || 0) * Number(p.quantity || 1),
            0
          );

          const taxAmount = subtotal * TAX_RATE;
          const totalIncludingTax = subtotal + taxAmount;

          return (
            <div key={order._id} className="order-card">
              
              <div className="order-header">
                <span className="customer-name">
                  {order.customerName}
                </span>
                <span className="order-status">
                  {order.status}
                </span>
              </div>

              <div className="bill-section">
                <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
                <p>Tax (18%): ₹{taxAmount.toFixed(2)}</p>
                <p className="total-amount">
                  Total: ₹{totalIncludingTax.toFixed(2)}
                </p>
              </div>

              <button
                className="process-btn"
                onClick={() => markProcessing(order._id)}
              >
                Mark as Processing
              </button>

              <div className="product-list">
                <strong>Products:</strong>
                {order.products.map((p, i) => (
                  <div key={i} className="product-item">
                    {p.name} - ₹{p.price} × {p.quantity || 1}
                  </div>
                ))}
              </div>

            </div>
          );
        })
      )}
    </div>
  );
};

export default SalesDashboard;