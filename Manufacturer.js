import React, { useState, useEffect } from "react";

const Manufacturer = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [stock, setStock] = useState([]);
  const [receivedOrders, setReceivedOrders] = useState([]);

  useEffect(() => {
    setStock(JSON.parse(localStorage.getItem("stock")) || []);
    setReceivedOrders(JSON.parse(localStorage.getItem("orderMessages")) || []);
  }, []);

  const handleLogin = () => {
    if (userId === "manufacturer" && password === "manufacturer123") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials!");
    }
  };

  const addStock = (medicine, quantity) => {
    if (medicine.trim() === "" || quantity.trim() === "") return;
    const updatedStock = [...stock, { medicine, quantity }];
    setStock(updatedStock);
    localStorage.setItem("stock", JSON.stringify(updatedStock));
  };

  const removeStock = (medicine) => {
    const updatedStock = stock.filter((item) => item.medicine !== medicine);
    setStock(updatedStock);
    localStorage.setItem("stock", JSON.stringify(updatedStock));
  };

  return (
    <div style={styles.container}>
      {!isLoggedIn ? (
        <div style={styles.loginBox}>
          <h2>Manufacturer Login</h2>
          <input style={styles.input} type="text" placeholder="User ID" onChange={(e) => setUserId(e.target.value)} />
          <input style={styles.input} type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          <button style={styles.loginButton} onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <div style={styles.dashboard}>
          <h2>Manufacturer Dashboard</h2>

          <div style={styles.card}>
            <h3>Manage Stock</h3>
            <input style={styles.input} type="text" placeholder="Medicine Name" id="medicineName" />
            <input style={styles.input} type="number" placeholder="Quantity" id="medicineQuantity" />
            <button style={styles.addButton} onClick={() => addStock(document.getElementById("medicineName").value, document.getElementById("medicineQuantity").value)}>Add Stock</button>
            <ul style={styles.list}>
              {stock.map((item, index) => (
                <li key={index} style={styles.listItem}>
                  {item.medicine} - {item.quantity} units
                  <button style={styles.deleteButton} onClick={() => removeStock(item.medicine)}>Remove</button>
                </li>
              ))}
            </ul>
          </div>

          <div style={styles.card}>
            <h3>Received Orders</h3>
            <ul style={styles.list}>
              {receivedOrders.map((order, index) => (
                <li key={index} style={styles.listItem}>{order}</li>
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
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    display: "inline-block",
  },
  input: {
    display: "block",
    margin: "10px auto",
    padding: "10px",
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
  dashboard: {
    marginTop: "20px",
  },
  card: {
    background: "#fff",
    margin: "20px auto",
    padding: "20px",
    width: "50%",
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
};

export default Manufacturer;