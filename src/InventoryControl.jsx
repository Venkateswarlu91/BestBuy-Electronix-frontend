import React, { useEffect, useState } from "react";
import "./InventoryControl.css";

const InventoryControl = ({ onClose }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/products", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();

      setProducts(
        data.map((p) => ({
          _id: p._id,
          name: p.name,
          stock: p.stock
        }))
      );
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const handleStockChange = (id, value) => {
    setProducts((prev) =>
      prev.map((p) =>
        p._id === id ? { ...p, stock: Number(value) } : p
      )
    );
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:5000/api/products/bulk-update",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ products })
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Inventory updated successfully!");
        if (onClose) onClose();
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error updating inventory");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <span className="close-btn" onClick={onClose}>
          ✖
        </span>
        <h3>Inventory Control</h3>

        <table>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="2">No products found</td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      value={p.stock}
                      onChange={(e) =>
                        handleStockChange(p._id, e.target.value)
                      }
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <button onClick={handleSave}>Save Inventory</button>
      </div>
    </div>
  );
};

export default InventoryControl;