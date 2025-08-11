import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [manufacturers, setManufacturers] = useState([]);
  const [wholesalers, setWholesalers] = useState([]);
  const [stockRequests, setStockRequests] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    setManufacturers(JSON.parse(localStorage.getItem("manufacturers")) || []);
    setWholesalers(JSON.parse(localStorage.getItem("wholesalers")) || []);
    setStockRequests(JSON.parse(localStorage.getItem("stockRequests")) || []);
  }, []);

  const handleLogin = () => {
    if (userId === "admin" && password === "admin123") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials!");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/"); // Redirect to homepage
  };

  const addManufacturer = (name) => {
    if (name.trim() === "") return;
    const updatedManufacturers = [...manufacturers, name];
    setManufacturers(updatedManufacturers);
    localStorage.setItem("manufacturers", JSON.stringify(updatedManufacturers));
  };

  const removeManufacturer = (name) => {
    const updatedManufacturers = manufacturers.filter((m) => m !== name);
    setManufacturers(updatedManufacturers);
    localStorage.setItem("manufacturers", JSON.stringify(updatedManufacturers));
  };

  const addWholesaler = (name, contact) => {
    if (name.trim() === "" || contact.trim() === "") return;
    const updatedWholesalers = [...wholesalers, { name, contact }];
    setWholesalers(updatedWholesalers);
    localStorage.setItem("wholesalers", JSON.stringify(updatedWholesalers));
  };

  const sendOrderToManufacturer = (request) => {
    alert(`Order sent to manufacturer: ${request.medicine} - ${request.quantity} units`);
    const updatedRequests = stockRequests.filter((req) => req !== request);
    setStockRequests(updatedRequests);
    localStorage.setItem("stockRequests", JSON.stringify(updatedRequests));
  };

  return (
    <div style={styles.container}>
      {!isLoggedIn ? (
        <div style={styles.loginBox}>
          <h2>Admin Login</h2>
          <input style={styles.input} type="text" placeholder="User ID" onChange={(e) => setUserId(e.target.value)} />
          <input style={styles.input} type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          <button style={styles.loginButton} onClick={handleLogin}>
            Login
          </button>
        </div>
      ) : (
        <div style={styles.dashboard}>
          <button style={styles.logoutButton} onClick={handleLogout}>
            Logout
          </button>

          <h2>Admin Dashboard</h2>

          {/* Side-by-Side Layout for Manage Manufacturers & Manage Wholesalers */}
          <div style={styles.flexContainer}>
            {/* Manufacturers Section */}
            <div style={styles.card}>
              <h3>Manage Manufacturers</h3>
              <input style={styles.input} type="text" placeholder="Manufacturer Name" id="manufacturerName" />
              <button
                style={styles.addButton}
                onClick={() => addManufacturer(document.getElementById("manufacturerName").value)}
              >
                Add Manufacturer
              </button>
              <ul style={styles.list}>
                {manufacturers.map((m, index) => (
                  <li key={index} style={styles.listItem}>
                    {m}{" "}
                    <button style={styles.deleteButton} onClick={() => removeManufacturer(m)}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Wholesalers Section */}
            <div style={styles.card}>
              <h3>Manage Wholesalers</h3>
              <input style={styles.input} type="text" placeholder="Wholesaler Name" id="wholesalerName" />
              <input style={styles.input} type="text" placeholder="Contact" id="wholesalerContact" />
              <button
                style={styles.addButton}
                onClick={() =>
                  addWholesaler(document.getElementById("wholesalerName").value, document.getElementById("wholesalerContact").value)
                }
              >
                Add Wholesaler
              </button>
              <ul style={styles.list}>
                {wholesalers.map((w, index) => (
                  <li key={index} style={styles.listItem}>
                    {w.name} - {w.contact}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stock Requests Section */}
          <div style={styles.card}>
            <h3>Stock Requests from Wholesalers</h3>
            <ul style={styles.list}>
              {stockRequests.map((req, index) => (
                <li key={index} style={styles.listItem}>
                  {req.wholesaler} requested {req.medicine} - {req.quantity} units
                  <button style={styles.sendButton} onClick={() => sendOrderToManufacturer(req)}>
                    Send Order
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  loginBox: {
    background: "#fff",
    padding: "40px 100px",
    borderRadius: "20px",
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    display: "inline-block",
  },
  input: {
    display: "block",
    margin: "10px auto",
    padding: "10px 50px",
    width: "80%",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  loginButton: {
    background: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 20px",
    cursor: "pointer",
    borderRadius: "5px",
  },
  logoutButton: {
    position: "absolute",
    top: "10px",
    right: "20px",
    background: "#dc3545",
    color: "white",
    border: "none",
    padding: "10px 15px",
    cursor: "pointer",
    borderRadius: "5px",
  },
  dashboard: {
    marginTop: "5px",
  },
  flexContainer: {
    display: "flex",
    //justifyContent: "center",
    gap: "50px",
    flexWrap: "wrap",
  },
  card: {
    background: "#fff",
    padding: "20px",
    width: "40%",
    borderRadius: "8px",
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
  },
  list: {
    listStyleType: "none",
    padding: 0,
  },
  listItem: {
    background: "#f8f9fa",
    margin: "5px 0",
    padding: "10px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  addButton: {
    background: "#28a745",
    color: "white",
    border: "none",
    padding: "10px",
    cursor: "pointer",
    marginTop: "10px",
    borderRadius: "5px",
  },
  deleteButton: {
    background: "#dc3545",
    padding: "5px 10px",
    borderRadius: "5px",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
  sendButton: {
    background: "#ffc107",
    padding: "5px 10px",
    borderRadius: "5px",
    border: "none",
    color: "black",
    cursor: "pointer",
  },
};

export default Admin;