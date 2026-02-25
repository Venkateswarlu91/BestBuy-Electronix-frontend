import React, { useState, useEffect } from "react";
import "./EditProduct.css";

const EditProduct = ({ product, onClose, onUpdate }) => {
  const [productName, setProductName] = useState("");
  const [brand, setBrand] = useState("");
  const [productType, setProductType] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [catalogType, setCatalogType] = useState("");
  const [color, setColor] = useState("");
  const [material, setMaterial] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [image, setImage] = useState("");
  const [status, setStatus] = useState("Visible");

  useEffect(() => {
    if (product) {
      setProductName(product.name ?? "");
      setBrand(product.brand ?? "");
      setProductType(product.productType ?? "");
      setProductCategory(product.productCategory ?? "");
      setCatalogType(product.catalogType ?? "");
      setColor(product.color ?? "");
      setMaterial(product.material ?? "");
      setPostalCode(product.postalCode ?? "");
      setPrice(product.price ?? 0);
      setStock(product.stock ?? 0);
      setImage(product.image ?? "");
      setStatus(product.status ?? "Visible");
    }
  }, [product]);

  const handleSave = async () => {
    if (!product?._id) {
      alert("Invalid product selected");
      return;
    }

    if (
      !productName ||
      !brand ||
      !productType ||
      !productCategory ||
      !catalogType ||
      !color ||
      !material ||
      !postalCode
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/products/${product._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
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
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to update product");
        return;
      }

      alert("Product updated successfully");
      onUpdate();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Server error while updating product");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <span className="close-btn" onClick={onClose}>✖</span>
        <h3>Edit Product Details</h3>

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

        <button onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
};

export default EditProduct;