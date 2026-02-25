import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import ShopNow from "./ShopNow";
import ManagerDashboard from "./ManagerDashboard";
import InventoryControl from "./InventoryControl";
import OrderProducts from "./OrderProducts";
import SalesDashboard from "./SalesDashboard";
import MyOrders from "./MyOrders";
import ProductLeadDashboard from "./ProductLeadDashboard";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>

          {/* Public Route */}
          <Route path="/" element={<Home />} />

          {/* 🔐 Customer Protected */}
          <Route
            path="/shop"
            element={
              <ProtectedRoute>
                <ShopNow />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-orders"
            element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            }
          />

          {/* 🔐 Manager Protected */}
          <Route
            path="/manager-dashboard"
            element={
              <ProtectedRoute>
                <ManagerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/inventory-control"
            element={
              <ProtectedRoute>
                <InventoryControl />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <OrderProducts />
              </ProtectedRoute>
            }
          />

          {/* 🔐 Sales Lead Protected */}
          <Route
            path="/sales-dashboard"
            element={
              <ProtectedRoute>
                <SalesDashboard />
              </ProtectedRoute>
            }
          />

          {/* 🔐 Product Lead Protected */}
          <Route
            path="/product-lead-dashboard"
            element={
              <ProtectedRoute>
                <ProductLeadDashboard />
              </ProtectedRoute>
            }
          />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;