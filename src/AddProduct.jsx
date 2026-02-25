import React from "react";
import "./AddProduct.css";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {

  const navigate = useNavigate();

  const categories = [
    { name: "TV", path: "/products/tv" },
    { name: "Fridge", path: "/products/fridge" },
    { name: "Mobile", path: "/products/mobile" },
    { name: "Sofa", path: "/products/sofa" },
    { name: "Table", path: "/products/table" },
    { name: "Lamp", path: "/products/lamp" }
  ];

  return (
    <div className="addproduct-container">

      <h2 className="addproduct-title">
        Product Categories
      </h2>

      <div style={{
        display: "grid",
        gap: "15px",
        marginTop: "30px"
      }}>
        {categories.map((cat, index) => (
          <button
            key={index}
            className="addproduct-btn"
            onClick={() => navigate(cat.path)}
          >
            {cat.name}
          </button>
        ))}
      </div>

    </div>
  );
};

export default AddProduct;