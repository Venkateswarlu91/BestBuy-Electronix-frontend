import React, { useState } from "react";
import "./ManagerDashboard.css";

import ViewProduct from "./ViewProduct";
import GiveAccess from "./GiveAccess";
import InventoryControl from "./InventoryControl";
import EditProduct from "./EditProduct";

const ManagerDashboard = () => {
  // Add Product form states
  const [showForm, setShowForm] = useState(false);
  const [productName, setProductName] = useState("");
  const [brand, setBrand] = useState("");
  const [productType, setProductType] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [catalogType, setCatalogType] = useState("");
  const [color, setColor] = useState("");
  const [material, setMaterial] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [status, setStatus] = useState("Visible");

  // Modal controls
  const [showView, setShowView] = useState(false);
  const [showAccess, setShowAccess] = useState(false);
  const [showInventory, setShowInventory] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Function to open Edit modal from ViewProduct list
  const handleEditClick = (product) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };

  // Add Product function
  const handleAddProduct = async () => {
    if (
      !productName ||
      !brand ||
      !productType ||
      !productCategory ||
      !catalogType ||
      !color ||
      !material ||
      !postalCode ||
      !price ||
      !stock
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: Date.now().toString(),
          name: productName,
          brand,
          productType,
          productCategory,
          catalogType,
          color,
          material,
          postalCode,
          price: Number(price),
          stock: Number(stock),
          image,
          status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Product Added Successfully");

      setShowForm(false);
      setProductName("");
      setBrand("");
      setProductType("");
      setProductCategory("");
      setCatalogType("");
      setColor("");
      setMaterial("");
      setPostalCode("");
      setPrice("");
      setStock("");
      setImage("");
      setStatus("Visible");
    } catch (error) {
      alert("Server Error");
      console.error(error);
    }
  };

  return (
    <div className="manager-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Manager Panel</h2>
        <button onClick={() => setShowForm(true)}>Add Product</button>
        <button onClick={() => setShowView(true)}>View All Products</button>
        <button onClick={() => setShowAccess(true)}>Give Access</button>
        <button onClick={() => setShowInventory(true)}>Controls Inventory</button>
        
      </div>

      {/* Main Content */}
      <div className="content">
        <h1>Manager Dashboard</h1>
      </div>

      {/* Add Product Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-box">
            <span className="close-btn" onClick={() => setShowForm(false)}>✖</span>
            <h3>Add New Product</h3>

            <input type="text" placeholder="Product Name" value={productName} onChange={(e) => setProductName(e.target.value)} />
            <input type="text" placeholder="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
            <input type="text" placeholder="Product Type" value={productType} onChange={(e) => setProductType(e.target.value)} />
            <input type="text" placeholder="Product Category" value={productCategory} onChange={(e) => setProductCategory(e.target.value)} />
            <input type="text" placeholder="Catalog Type" value={catalogType} onChange={(e) => setCatalogType(e.target.value)} />
            <input type="text" placeholder="Color" value={color} onChange={(e) => setColor(e.target.value)} />
            <input type="text" placeholder="Material" value={material} onChange={(e) => setMaterial(e.target.value)} />
            <input type="text" placeholder="Postal / Zip Code" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
            <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
            <input type="number" placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)} />
            <input type="text" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Visible">Visible</option>
              <option value="Invisible">Invisible</option>
            </select>

            <button onClick={handleAddProduct}>Save Product</button>
          </div>
        </div>
      )}

      {/* View Products Modal */}
      {showView && (
        <ViewProduct
          onClose={() => setShowView(false)}
          onEdit={handleEditClick} // Pass edit handler to ViewProduct
        />
      )}

      {/* Edit Product Modal */}
      {showEditModal && editingProduct && (
        <EditProduct
          product={editingProduct}
          onClose={() => setShowEditModal(false)}
          onUpdate={() => setShowView(true)} // reload view after update
        />
      )}

      {/* Give Access Modal */}
      {showAccess && <GiveAccess onClose={() => setShowAccess(false)} />}

      {/* Inventory Control Modal */}
      {showInventory && <InventoryControl onClose={() => setShowInventory(false)} />}
    </div>
  );
};

export default ManagerDashboard;