import React, { useState } from "react";

const PurchaseOrderForm = ({ onCreated }) => {
  const [supplierName, setSupplierName] = useState("");
  const [supplierAddress, setSupplierAddress] = useState("");
  const [products, setProducts] = useState([{ productId: "", productName: "", quantity: 1, price: 0 }]);

  const handleCreatePO = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/purchase-order/create", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ supplierName, supplierAddress, products })
    });

    const data = await res.json();
    if (!res.ok) return alert(data.message);

    alert("Purchase Order Created!");
    onCreated && onCreated();
  };

  return (
    <div>
      <h3>Create Purchase Order</h3>
      <input placeholder="Supplier Name" value={supplierName} onChange={e => setSupplierName(e.target.value)} />
      <input placeholder="Supplier Address" value={supplierAddress} onChange={e => setSupplierAddress(e.target.value)} />
      
      {products.map((p, i) => (
        <div key={i}>
          <input placeholder="Product ID" value={p.productId} onChange={e => {
            const newProducts = [...products]; newProducts[i].productId = e.target.value; setProducts(newProducts);
          }} />
          <input placeholder="Product Name" value={p.productName} onChange={e => {
            const newProducts = [...products]; newProducts[i].productName = e.target.value; setProducts(newProducts);
          }} />
          <input type="number" placeholder="Quantity" value={p.quantity} onChange={e => {
            const newProducts = [...products]; newProducts[i].quantity = e.target.value; setProducts(newProducts);
          }} />
          <input type="number" placeholder="Price" value={p.price} onChange={e => {
            const newProducts = [...products]; newProducts[i].price = e.target.value; setProducts(newProducts);
          }} />
        </div>
      ))}

      <button onClick={() => setProducts([...products, { productId: "", productName: "", quantity: 1, price: 0 }])}>
        Add Product
      </button>

      <button onClick={handleCreatePO}>Create Purchase Order</button>
    </div>
  );
};

export default PurchaseOrderForm;