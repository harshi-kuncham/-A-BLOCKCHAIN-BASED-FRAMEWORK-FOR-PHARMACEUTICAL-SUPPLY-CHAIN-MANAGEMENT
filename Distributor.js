import React, { useState, useEffect } from "react";

const styles = {
  container: { padding: "20px", textAlign: "center" },
  header: { 
    position: "fixed", top: "0", left: "0", width: "100%", 
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "10px", backgroundColor: "#007bff", color: "#fff", zIndex: "1000" 
  },
  content: { marginTop: "80px", padding: "20px" }, // Pushes content down
  tabContainer: { display: "flex", justifyContent: "center", marginTop: "20px", borderBottom: "2px solid #ddd" },
  tab: { flex: 1, padding: "15px", cursor: "pointer", textAlign: "center", fontWeight: "bold" },
  activeTab: { backgroundColor: "#007bff", color: "#fff" },
  table: { width: "100%", borderCollapse: "collapse", marginTop: "20px" },
  th: { backgroundColor: "#f8f9fa", padding: "10px", border: "1px solid #ddd" },
  td: { padding: "10px", border: "1px solid #ddd", textAlign: "center" },
  completeButton: { backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "5px 10px", cursor: "pointer", borderRadius: "5px" },
  loginContainer: { display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", marginTop: "50px" },
  inputField: { width: "250px", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" },
  button: { padding: "10px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
};

const Distributor = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [Id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [pendingOrders, setPendingOrders] = useState([]);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [view, setView] = useState("pending");

  useEffect(() => {
    const storedPending = JSON.parse(localStorage.getItem("pendingOrders")) || [];
    const storedCompleted = JSON.parse(localStorage.getItem("completedOrders")) || [];
    setPendingOrders(storedPending);
    setCompletedOrders(storedCompleted);
  }, []);

  const handleLogin = () => {
    const distributors = JSON.parse(localStorage.getItem("distributors")) || [];
    const user = distributors.find(user => user.id === Id && user.password === password);
    if (user) {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials!");
    }
  };

  const completeOrder = (index) => {
    // Get the order to complete
    const orderToComplete = pendingOrders[index];
    
    // Create a new array without the completed order
    const updatedPendingOrders = pendingOrders.filter((_, i) => i !== index);
    
    // Update the pending orders state
    setPendingOrders(updatedPendingOrders);
    
    // Add to completed orders
    const updatedCompletedOrders = [...completedOrders, orderToComplete];
    setCompletedOrders(updatedCompletedOrders);
    
    // Update localStorage
    localStorage.setItem("pendingOrders", JSON.stringify(updatedPendingOrders));
    localStorage.setItem("completedOrders", JSON.stringify(updatedCompletedOrders));
  };

  return (
    <div style={styles.container}>
      {!isLoggedIn ? (
        <div style={styles.loginContainer}>
          <h2>Distributor Login</h2>
          <input type="text" placeholder="Id" style={styles.inputField} onChange={(e) => setId(e.target.value)} />
          <input type="password" placeholder="Password" style={styles.inputField} onChange={(e) => setPassword(e.target.value)} />
          <button style={styles.button} onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <>
          {/* Fixed Dashboard */}
          <div style={styles.header}>
            <h2>Distributor Dashboard</h2>
          </div>

          {/* Line Divider with Two Tabs */}
          <div style={styles.tabContainer}>
            <div style={{ ...styles.tab, ...(view === "pending" ? styles.activeTab : {}) }} onClick={() => setView("pending")}>
              Pending Deliveries
            </div>
            <div style={{ ...styles.tab, ...(view === "completed" ? styles.activeTab : {}) }} onClick={() => setView("completed")}>
              Completed Deliveries
            </div>
          </div>

          {/* Content Area */}
          <div style={styles.content}>
            {view === "pending" ? (
              <div>
                <h3>Pending Deliveries</h3>
                {pendingOrders.length === 0 ? <p>No pending orders</p> : (
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Name</th>
                        <th style={styles.th}>Item</th>
                        <th style={styles.th}>Cost</th>
                        <th style={styles.th}>Address</th>
                        <th style={styles.th}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingOrders.map((order, index) => (
                        <tr key={index}>
                          <td style={styles.td}>{order.name}</td>
                          <td style={styles.td}>{order.item}</td>
                          <td style={styles.td}>{order.cost}</td>
                          <td style={styles.td}>{order.address}</td>
                          <td style={styles.td}>
                            <button style={styles.completeButton} onClick={() => completeOrder(index)}>Complete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            ) : (
              <div>
                <h3>Completed Deliveries</h3>
                {completedOrders.length === 0 ? <p>No completed orders</p> : (
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Name</th>
                        <th style={styles.th}>Item</th>
                        <th style={styles.th}>Cost</th>
                        <th style={styles.th}>Address</th>
                      </tr>
                    </thead>
                    <tbody>
                      {completedOrders.map((order, index) => (
                        <tr key={index}>
                          <td style={styles.td}>{order.name}</td>
                          <td style={styles.td}>{order.item}</td>
                          <td style={styles.td}>{order.cost}</td>
                          <td style={styles.td}>{order.address}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Distributor;