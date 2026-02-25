import React, { useEffect, useState } from "react";
import "./ManagerDashboard.css";
import EditProduct from "./EditProduct";
import ViewProduct from "./ViewProduct";

const ITEMS_PER_PAGE = 10;

const ProductLeadDashboard = () => {
  const token = localStorage.getItem("token");

  // ================= STATE =================
  const [orders, setOrders] = useState([]);
  const [history, setHistory] = useState([]);
  const [products, setProducts] = useState([]);

  const [showOrders, setShowOrders] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [showProducts, setShowProducts] = useState(false);

  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // ================= FETCH ORDERS =================
  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch(
        "http://localhost:5000/api/orders/product-lead",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!res.ok) return;

      const data = await res.json();
      setOrders(data.filter((order) => order.status === "Processing"));
    } catch (err) {
      console.error("Fetch Orders Error:", err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchHistory = async () => {
    setLoadingHistory(true);
    try {
      const res = await fetch(
        "http://localhost:5000/api/orders/product-lead/history",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!res.ok) return;

      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.error("Fetch History Error:", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch("http://localhost:5000/api/products", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) return;

      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Fetch Products Error:", err);
    } finally {
      setLoadingProducts(false);
    }
  };

  // ================= UPDATE ORDER =================
  const markShipped = async (orderId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/orders/product-lead/update-status/${orderId}`,
        { method: "PUT", headers: { Authorization: `Bearer ${token}` } }
      );

      const data = await res.json();
      if (!res.ok) return alert(data.message);

      alert("Order marked as Shipped");
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  // ================= PRODUCT ACTIONS =================
const handleEditClick = async (product) => {
  // If full object is passed, use its _id
  const productId =
    typeof product === "object" ? product._id : product;

  if (!productId) {
    return alert("Product ID missing");
  }

  try {
    const res = await fetch(
      `http://localhost:5000/api/products/${productId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();
    if (!res.ok) {
      return alert(data.message || "Product not found");
    }

    setEditingProduct(data);
    setShowEditModal(true);
  } catch (err) {
    console.error(err);
    alert("Error fetching product");
  }
};

const handleDelete = async (product) => {
  const productId =
    typeof product === "object" ? product._id : product;

  if (!productId) return;

  if (!window.confirm("Are you sure you want to delete this product?"))
    return;

  try {
    const res = await fetch(
      `http://localhost:5000/api/products/${productId}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();
    if (!res.ok) return alert(data.message);

    alert("Product deleted successfully");
    fetchProducts();
  } catch (err) {
    console.error(err);
  }
};

  // ================= PAGINATION =================
  const paginate = (data) => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return data.slice(start, start + ITEMS_PER_PAGE);
  };

  const totalPages = (dataLength) =>
    Math.ceil(dataLength / ITEMS_PER_PAGE);

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="manager-container">
      <div className="sidebar">
        <h2>Product Lead Panel</h2>

        <button
          onClick={() => {
            setShowOrders(true);
            setShowHistory(false);
            setShowProducts(false);
            setCurrentPage(1);
            fetchOrders();
          }}
        >
          Orders to Ship
        </button>

        <button
          onClick={() => {
            setShowOrders(false);
            setShowHistory(true);
            setShowProducts(false);
            setCurrentPage(1);
            fetchHistory();
          }}
        >
          Order History
        </button>

        <button
          onClick={() => {
            setShowOrders(false);
            setShowHistory(false);
            setShowProducts(true);
            setCurrentPage(1);
            fetchProducts();
          }}
        >
          View Products
        </button>
      </div>

      <div className="content">
        <h1>Product Lead Dashboard</h1>

        {/* ================= ORDERS ================= */}
        {showOrders && (
          <>
            {loadingOrders ? (
              <p>Loading Orders...</p>
            ) : orders.length === 0 ? (
              <p>No orders to ship.</p>
            ) : (
              paginate(orders).map((order) => (
                <div key={order._id} className="order-card">
                  <p>
                    <strong>{order.customerName}</strong> | ₹
                    {order.totalAmount} | {order.status}
                  </p>

                  <button onClick={() => markShipped(order._id)}>
                    Mark as Shipped
                  </button>

                  {order.products.map((p, i) => {
                    const productId = p.product?._id;

                    return (
                      <div key={i} className="product-item">
                        <p>
                          {p.product?.name} - ₹{p.price}
                        </p>

                        <button
                          onClick={() => handleEditClick(productId)}
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(productId)}
                        >
                          Delete
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))
            )}
          </>
        )}

        {/* ================= HISTORY ================= */}
        {showHistory &&
          paginate(history).map((order) => (
            <div key={order._id} className="order-card">
              <p>
                <strong>{order.customerName}</strong> | ₹
                {order.totalAmount} | {order.status}
              </p>
            </div>
          ))}

        {/* ================= PRODUCTS ================= */}
        {showProducts && (
          <ViewProduct
            onClose={() => setShowProducts(false)}
            onEdit={handleEditClick}
            onDelete={handleDelete}
            products={products}
            loading={loadingProducts}
          />
        )}

        {/* ================= EDIT MODAL ================= */}
        {showEditModal && editingProduct && (
          <EditProduct
            product={editingProduct}
            onClose={() => setShowEditModal(false)}
            onUpdate={() => {
              fetchOrders();
              fetchProducts();
            }}
          />
        )}
      </div>
    </div>
  );
};

export default ProductLeadDashboard;