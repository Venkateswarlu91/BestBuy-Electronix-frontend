import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleShopClick = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      // 🔥 Trigger Login Modal
      window.dispatchEvent(new Event("openLogin"));
      return;
    }

    navigate("/shop");
  };

  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-left">
          <h1>Welcome to BestBuy Electronix</h1>
          <p>
            Pay Less, Get More. Explore the latest electronic appliances
            and computer products at the best affordable prices.
          </p>

          <button
            className="shop-btn"
            onClick={handleShopClick}
          >
            Shop Now
          </button>
        </div>

        <div className="hero-right">
          <img
            src="https://5.imimg.com/data5/AL/RP/GQ/SELLER-57010916/electronic-products-500x500.jpg"
            alt="Electronic Products"
          />
        </div>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section className="food-gallery">
        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
            alt="Mobile Phones"
          />
          <p>Latest Smartphones</p>
        </div>

        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
            alt="Laptops"
          />
          <p>High Performance Laptops</p>
        </div>

        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04"
            alt="Televisions"
          />
          <p>Smart LED TVs</p>
        </div>

        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1580910051074-3eb694886505"
            alt="Home Appliances"
          />
          <p>Home Appliances</p>
        </div>
      </section>

    </div>
  );
};

export default Home;