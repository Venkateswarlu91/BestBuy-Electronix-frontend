import React, { useState, useEffect } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./ShopNow.css";

const categories = ["All", "Mobile", "Laptop", "TV"];
const sortOptions = [
  "Default",
  "Price: Low to High",
  "Price: High to Low",
  "Name A-Z",
  "Name Z-A"
];

const ShopNow = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [sortType, setSortType] = useState("Default");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // ================= Fetch Products =================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/products",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (!response.ok) {
          throw new Error("Unauthorized or server error");
        }

        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ================= Save Cart =================
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ================= Filter Available Products =================
  let filteredProducts = products.filter(
    (item) => item.stock > 0 && item.status === "Visible"
  );

  // Category filter
  if (selectedCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      (item) => item.productCategory === selectedCategory
    );
  }

  // Sort
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortType) {
      case "Price: Low to High":
        return a.price - b.price;
      case "Price: High to Low":
        return b.price - a.price;
      case "Name A-Z":
        return a.name.localeCompare(b.name);
      case "Name Z-A":
        return b.name.localeCompare(a.name);
      default:
        return 0;
    }
  });

  // ================= Add To Cart =================
 const handleAddToCart = (product) => {
  setCart((prevCart) => {
    const existingProduct = prevCart.find(
      (item) => item._id === product._id
    );

    if (existingProduct) {
      // 🚨 Check stock limit
      if (existingProduct.quantity >= product.stock) {
        alert("Cannot add more than available stock");
        return prevCart;
      }

      const updatedCart = prevCart.map((item) =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      return updatedCart;
    } else {
      if (product.stock < 1) {
        alert("Product is out of stock");
        return prevCart;
      }

      return [...prevCart, { ...product, quantity: 1 }];
    }
  });
};
  const totalCartQuantity = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading products...</h2>;
  }

  return (
    <div className="shop-container">
      <div className="shop-header">
        <h2>Electronic Products</h2>

   <div
  className="cart-icon"
  onClick={() => {
    if (totalCartQuantity === 0) {
      alert("Please add the products");
      return;
    }
    navigate("/orders");
  }}
  style={{ cursor: "pointer" }}
>
  <FaShoppingCart size={24} />
  <span>{totalCartQuantity}</span>
</div>
      </div>

      <div className="category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="sort-dropdown">
        <label>Sort By: </label>
        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
        >
          {sortOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div className="product-card" key={item._id}>
              <img
                src={item.image || "https://via.placeholder.com/150"}
                alt={item.name}
              />
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
              <p>Brand: {item.brand}</p>
              <p>Stock: {item.stock}</p>
              <button onClick={() => handleAddToCart(item)}>
                ADD TO CART
              </button>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center" }}>
            No products available
          </p>
        )}
      </div>
    </div>
  );
};

export default ShopNow;