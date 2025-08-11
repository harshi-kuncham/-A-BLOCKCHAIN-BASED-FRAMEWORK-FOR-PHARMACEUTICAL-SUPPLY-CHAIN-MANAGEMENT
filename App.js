import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Admin from "./pages/Admin";
import Manufacturer from "./pages/Manufacturer";
import Wholesaler from "./pages/Wholesaler";
import Distributor from "./pages/Distributor";
import Customer from "./pages/Customer";
import Cart from "./pages/cart";  // ✅ Import Cart
import "./App.css";

function Layout({ children }) {
  const location = useLocation();
  const hideNavbar = ["/admin", "/manufacturer", "/wholesaler", "/distributor", "/customer", "/cart"].includes(location.pathname);

  return (
    <div className="app-container">
      {!hideNavbar && (
        <nav className="navbar">
          <Link to="/admin">Admin</Link>
          <Link to="/manufacturer">Manufacturer</Link>
          <Link to="/wholesaler">Wholesaler</Link>
          <Link to="/distributor">Distributor</Link>
          <Link to="/customer">Customer</Link>
        </nav>
      )}
      <div className="content">
        {!hideNavbar && <h1>Welcome to the Pharmaceutical Supply Chain Management System</h1>}
        {children}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin" element={<Layout><Admin /></Layout>} />
        <Route path="/manufacturer" element={<Layout><Manufacturer /></Layout>} />
        <Route path="/wholesaler" element={<Layout><Wholesaler /></Layout>} />
        <Route path="/distributor" element={<Layout><Distributor /></Layout>} />
        <Route path="/customer" element={<Layout><Customer /></Layout>} />
        <Route path="/cart" element={<Layout><Cart /></Layout>} />  {/* ✅ Added Route */}
        <Route path="/" element={<Layout />} />
      </Routes>
    </Router>
  );
}

export default App;