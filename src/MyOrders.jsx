import React, { useEffect, useState } from "react";
import './MyOrders.css';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const steps = ["Booked", "Processing", "Shipped", "Completed", "Returned"];
  const TAX_RATE = 0.18;

  useEffect(() => {
    fetchOrders();
  }, []);

  // ================= FETCH ORDERS =================
  const fetchOrders = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch("http://localhost:5000/api/orders/my-orders", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) return;

      const data = await res.json();

      // ✅ Sort by createdAt (latest first)
      const sortedOrders = data.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setOrders(sortedOrders);

    } catch (err) {
      console.error("Fetch Orders Error:", err);
    }
  };

  // ================= DELETE ORDER =================
  const deleteOrder = async (orderId) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const confirmDelete = window.confirm("Are you sure you want to delete this order?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/orders/delete/${orderId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to delete order");
        return;
      }

      alert("Order deleted successfully");
      fetchOrders();

    } catch (err) {
      console.error("Delete Order Error:", err);
    }
  };

  // ================= HELPER FUNCTIONS =================
  const getStepIndex = (status) =>
    steps.indexOf(status) === -1 ? 0 : steps.indexOf(status);

  const updateOrderStatus = async (orderId, status) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/orders/customer/update-status/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Failed to update order status");
        return;
      }

      alert(`Order marked as ${status}`);
      fetchOrders();
    } catch (err) {
      console.error("Update Order Status Error:", err);
      alert("Server error while updating order status");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => {
          // ================= CALCULATE BILL =================
          const subtotal = order.products.reduce(
            (total, p) =>
              total + Number(p.price || 0) * Number(p.quantity || 1),
            0
          );

          const taxAmount = subtotal * TAX_RATE;
          const finalTotal = subtotal + taxAmount;

          return (
            <div
              key={order._id}
              style={{
                marginBottom: "30px",
                border: "1px solid #ccc",
                padding: "15px",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              {/* ================= BILL SECTION ================= */}
              <h4>Subtotal: ₹{subtotal.toFixed(2)}</h4>
              <h4>Tax (18%): ₹{taxAmount.toFixed(2)}</h4>
              <h3>Total: ₹{finalTotal.toFixed(2)}</h3>

              <p>Status: <strong>{order.status}</strong></p>

              {/* ================= STEP TRACKER ================= */}
              <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
                {steps.map((step, idx) => (
                  <div key={idx} style={{ textAlign: "center", flex: 1 }}>
                    <div
                      style={{
                        width: "30px",
                        height: "30px",
                        borderRadius: "50%",
                        background:
                          getStepIndex(order.status) >= idx
                            ? "green"
                            : "#ccc",
                        color: "white",
                        lineHeight: "30px",
                        fontWeight: "bold",
                        margin: "0 auto 5px auto",
                      }}
                    >
                      {idx + 1}
                    </div>
                    <p style={{ fontSize: "12px", margin: 0 }}>{step}</p>
                  </div>
                ))}
              </div>

              {/* ================= PRODUCT LIST ================= */}
              <div style={{ marginTop: "15px" }}>
                <h5>Products:</h5>
                {order.products.map((p, i) => (
                  <p key={i} style={{ marginLeft: "15px" }}>
                    {p.name} - ₹{p.price} × {p.quantity || 1}
                  </p>
                ))}
              </div>

              {/* ================= ACTION BUTTONS ================= */}
              {order.status === "Shipped" && (
                <div
                  style={{
                    marginTop: "10px",
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() =>
                      updateOrderStatus(order._id, "Completed")
                    }
                    style={{ padding: "5px 10px" }}
                  >
                    Confirm Delivery
                  </button>

                  <button
                    onClick={() =>
                      updateOrderStatus(order._id, "Returned")
                    }
                    style={{
                      padding: "5px 10px",
                      background: "red",
                      color: "white",
                    }}
                  >
                    Return Order
                  </button>
                </div>
              )}

              {/* ================= DELETE BUTTON ================= */}
              <div style={{ marginTop: "15px" }}>
                <button
                  onClick={() => deleteOrder(order._id)}
                  style={{
                    padding: "6px 12px",
                    background: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Delete Order
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default MyOrders;