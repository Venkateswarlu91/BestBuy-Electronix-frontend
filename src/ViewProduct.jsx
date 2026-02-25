import React, { useEffect, useState } from "react";

const ViewProduct = ({ onClose, onEdit }) => {
  const [products, setProducts] = useState([]);
  const token = localStorage.getItem("token");

  // ================= Fetch Products =================
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        console.error("Failed to fetch products");
        return;
      }

      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ================= Delete Product =================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        return alert(data.message || "Delete failed");
      }

      alert("Product deleted successfully");

      // Refresh list after delete
      fetchProducts();

    } catch (err) {
      console.error("Delete error:", err);
      alert("Server error while deleting product");
    }
  };

  // ================= Filter Available Products =================
  const availableProducts = products.filter(
    (product) => product.stock > 0 && product.status === "Visible"
  );

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <span className="close-btn" onClick={onClose}>
          ✖
        </span>

        <h3>All Products</h3>

        {availableProducts.length === 0 ? (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            No products available
          </p>
        ) : (
          availableProducts.map((product) => (
            <div key={product._id} className="product-card">
              <p>
                <strong>{product.name}</strong> | ₹{product.price} | Stock:{" "}
                {product.stock}
              </p>

              <div style={{ marginTop: "8px" }}>
                <button onClick={() => onEdit(product)}>Edit</button>
                <button
                  onClick={() => handleDelete(product._id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ViewProduct;