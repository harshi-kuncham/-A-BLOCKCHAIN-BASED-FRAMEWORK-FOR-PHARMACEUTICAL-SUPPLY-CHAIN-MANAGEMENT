import React, { useState, useEffect } from "react";

const Wholesaler = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [distributors, setDistributors] = useState([]);
  const [pendingDeliveries, setPendingDeliveries] = useState([]);
  const [activeTab, setActiveTab] = useState("medicines");
  // State for assigning distributor
  const [selectedDistributor, setSelectedDistributor] = useState("");

  // Medicine states
  const [medicineName, setMedicineName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [manufactureDate, setManufactureDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  // Distributor states
  const [distributorName, setDistributorName] = useState("");
  const [distributorPhone, setDistributorPhone] = useState("");
  const [distributorId, setDistributorId] = useState("");
  const [distributorPassword, setDistributorPassword] = useState("");

  useEffect(() => {
    const storedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const storedDistributors = JSON.parse(localStorage.getItem("distributors")) || [];
    
    // Load orders from both potential sources and combine them
    const storedWholesalerOrders = JSON.parse(localStorage.getItem("wholesalerOrders")) || [];
    const storedCartOrders = JSON.parse(localStorage.getItem("cartOrders")) || [];
    const storedDeliveries = JSON.parse(localStorage.getItem("pendingDeliveries")) || [];
    
    // Combine all orders from different sources
    const allOrders = [...storedWholesalerOrders, ...storedCartOrders, ...storedDeliveries];

    setMedicines(storedMedicines);
    setDistributors(storedDistributors);
    setPendingDeliveries(allOrders);
    
    // Set up event listener for localStorage changes
    window.addEventListener('storage', handleStorageChange);
    
    // Clean up event listener when component unmounts
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  // Function to handle storage changes and update orders in real-time
  const handleStorageChange = (e) => {
    if (e.key === "wholesalerOrders" || e.key === "cartOrders" || e.key === "pendingDeliveries") {
      // Reload all order sources
      const storedWholesalerOrders = JSON.parse(localStorage.getItem("wholesalerOrders")) || [];
      const storedCartOrders = JSON.parse(localStorage.getItem("cartOrders")) || [];
      const storedDeliveries = JSON.parse(localStorage.getItem("pendingDeliveries")) || [];
      
      // Update the state with the new combined orders
      setPendingDeliveries([...storedWholesalerOrders, ...storedCartOrders, ...storedDeliveries]);
    }
  };

  // Additional function to actively check for new orders
  const refreshOrders = () => {
    const storedWholesalerOrders = JSON.parse(localStorage.getItem("wholesalerOrders")) || [];
    const storedCartOrders = JSON.parse(localStorage.getItem("cartOrders")) || [];
    const storedDeliveries = JSON.parse(localStorage.getItem("pendingDeliveries")) || [];
    
    setPendingDeliveries([...storedWholesalerOrders, ...storedCartOrders, ...storedDeliveries]);
  };

  const handleLogin = () => {
    if (id === "wholesaler" && password === "wholesaler123") {
      setIsLoggedIn(true);
      // Refresh orders on login to ensure latest data
      refreshOrders();
    } else {
      alert("Invalid Credentials!");
    }
  };

  const addStock = () => {
    if (!medicineName || !price || !stock || !manufactureDate || !expiryDate) {
      alert("Please fill all fields.");
      return;
    }

    const newMedicine = { 
      name: medicineName, 
      price: Number(price), 
      stock: Number(stock), 
      manufactureDate, 
      expiryDate 
    };
    
    const updatedMedicines = [...medicines, newMedicine];
    setMedicines(updatedMedicines);
    localStorage.setItem("medicines", JSON.stringify(updatedMedicines));

    // Update the customer.js file data through localStorage
    const customerMedicines = JSON.parse(localStorage.getItem("customerMedicines")) || [];
    localStorage.setItem("customerMedicines", JSON.stringify([...customerMedicines, newMedicine]));

    setMedicineName("");
    setPrice("");
    setStock("");
    setManufactureDate("");
    setExpiryDate("");
    alert("Medicine added successfully!");
  };

  const deleteMedicine = (index) => {
    const updatedMedicines = medicines.filter((_, i) => i !== index);
    setMedicines(updatedMedicines);
    localStorage.setItem("medicines", JSON.stringify(updatedMedicines));

    // Update customer data as well
    localStorage.setItem("customerMedicines", JSON.stringify(updatedMedicines));
    
    alert("Medicine removed successfully!");
  };

  const addDistributor = () => {
    if (!distributorName || !distributorPhone || !distributorId || !distributorPassword) {
      alert("Please fill all fields.");
      return;
    }

    const newDistributor = { 
      name: distributorName, 
      phone: distributorPhone,
      id: distributorId, 
      password: distributorPassword 
    };
    
    const updatedDistributors = [...distributors, newDistributor];
    setDistributors(updatedDistributors);
    localStorage.setItem("distributors", JSON.stringify(updatedDistributors));

    // Update distributor.js file data through localStorage
    localStorage.setItem("distributorData", JSON.stringify(updatedDistributors));

    setDistributorName("");
    setDistributorPhone("");
    setDistributorId("");
    setDistributorPassword("");
    alert("Distributor added successfully!");
  };

  const deleteDistributor = (index) => {
    const updatedDistributors = distributors.filter((_, i) => i !== index);
    setDistributors(updatedDistributors);
    localStorage.setItem("distributors", JSON.stringify(updatedDistributors));
    
    // Update distributor.js data as well
    localStorage.setItem("distributorData", JSON.stringify(updatedDistributors));

    alert("Distributor removed successfully!");
  };

  // New function to assign a distributor to a pending delivery
  const assignDistributor = (orderIndex) => {
    if (!selectedDistributor) {
      alert("Please select a distributor first!");
      return;
    }

    // Get the current order
    const order = pendingDeliveries[orderIndex];
    
    // Find distributor details
    const distributorInfo = distributors.find(d => d.id === selectedDistributor);
    if (!distributorInfo) {
      alert("Selected distributor not found!");
      return;
    }

    // Update the pending deliveries list by removing this order
    const updatedPendingDeliveries = pendingDeliveries.filter((_, i) => i !== orderIndex);
    setPendingDeliveries(updatedPendingDeliveries);
    
    // Update localStorage to remove this order from all pending sources
    const storedWholesalerOrders = JSON.parse(localStorage.getItem("wholesalerOrders")) || [];
    const filteredWholesalerOrders = storedWholesalerOrders.filter(o => 
      !(o.orderId === order.orderId || 
        (o.items && order.items && JSON.stringify(o.items) === JSON.stringify(order.items) && 
         o.totalCost === order.totalCost))
    );
    localStorage.setItem("wholesalerOrders", JSON.stringify(filteredWholesalerOrders));
    
    const storedCartOrders = JSON.parse(localStorage.getItem("cartOrders")) || [];
    const filteredCartOrders = storedCartOrders.filter(o => 
      !(o.orderId === order.orderId || 
        (o.items && order.items && JSON.stringify(o.items) === JSON.stringify(order.items) && 
         o.totalCost === order.totalCost))
    );
    localStorage.setItem("cartOrders", JSON.stringify(filteredCartOrders));
    
    // Format order for distributor's pending list
    const distributorOrder = {
      name: order.customer || order.address?.name || "Customer",
      item: order.items ? order.items.map(item => `${item.name || item.medicineName} (${item.quantity || 1})`).join(", ") : "N/A",
      cost: typeof order.totalCost === 'number' ? order.totalCost.toFixed(2) : order.totalCost || "N/A",
      address: formatAddress(order.address),
      orderId: order.orderId || `ORDER-${Math.floor(Math.random() * 10000)}`,
      assignedDate: new Date().toISOString(),
      distributorId: distributorInfo.id,
      distributorName: distributorInfo.name,
      distributorPhone: distributorInfo.phone,
      status: "Pending Delivery",
      originalOrder: order // Keep original order data for reference
    };
    
    // Add to distributor's pending orders
    const pendingOrders = JSON.parse(localStorage.getItem("pendingOrders")) || [];
    pendingOrders.push(distributorOrder);
    localStorage.setItem("pendingOrders", JSON.stringify(pendingOrders));
    
    // Track assigned orders separately for better management
    const assignedOrders = JSON.parse(localStorage.getItem("assignedOrders")) || [];
    assignedOrders.push({
      ...distributorOrder,
      assignmentTime: new Date().toISOString()
    });
    localStorage.setItem("assignedOrders", JSON.stringify(assignedOrders));
    
    alert(`Order successfully assigned to ${distributorInfo.name}!`);
    setSelectedDistributor("");
    
    // Refresh the orders list after assignment
    refreshOrders();
  };

  // Helper function to format address
  const formatAddress = (address) => {
    if (!address) return "N/A";
    
    if (typeof address === 'string') {
      return address;
    }
    
    // Format object address
    let formattedAddress = `${address.name || ""}, ${address.phone || ""}`;
    if (address.village) formattedAddress += `, ${address.village}`;
    if (address.mandal) formattedAddress += `, ${address.mandal}`;
    if (address.district) formattedAddress += `, ${address.district}`;
    if (address.state) formattedAddress += `, ${address.state}`;
    if (address.country) formattedAddress += `, ${address.country}`;
    if (address.pincode) formattedAddress += `, PIN: ${address.pincode}`;
    
    return formattedAddress;
  };

  // Render medicine management tab
  const renderMedicinesTab = () => {
    return (
      <div>
        <h3>Add Medicine to Stock</h3>
        <div style={styles.formContainer}>
          <input 
            type="text" 
            placeholder="Medicine Name" 
            style={styles.inputField} 
            value={medicineName} 
            onChange={(e) => setMedicineName(e.target.value)} 
          />
          <input 
            type="number" 
            placeholder="Price" 
            style={styles.inputField} 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
          />
          <input 
            type="number" 
            placeholder="Stock Quantity" 
            style={styles.inputField} 
            value={stock} 
            onChange={(e) => setStock(e.target.value)} 
          />
          <input 
            type="date" 
            placeholder="Manufacture Date" 
            style={styles.inputField} 
            value={manufactureDate} 
            onChange={(e) => setManufactureDate(e.target.value)} 
          />
          <input 
            type="date" 
            placeholder="Expiry Date" 
            style={styles.inputField} 
            value={expiryDate} 
            onChange={(e) => setExpiryDate(e.target.value)} 
          />
          <button style={styles.button} onClick={addStock}>Add Medicine</button>
        </div>

        <h3>Medicine Stock</h3>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.tableHeader}>Medicine Name</th>
                <th style={styles.tableHeader}>Price</th>
                <th style={styles.tableHeader}>Stock</th>
                <th style={styles.tableHeader}>Manufacture Date</th>
                <th style={styles.tableHeader}>Expiry Date</th>
                <th style={styles.tableHeader}>Action</th>
              </tr>
            </thead>
            <tbody>
              {medicines.length === 0 ? (
                <tr>
                  <td colSpan="6" style={styles.tableCell}>No medicines available</td>
                </tr>
              ) : (
                medicines.map((medicine, index) => (
                  <tr key={index}>
                    <td style={styles.tableCell}>{medicine.name}</td>
                    <td style={styles.tableCell}>${medicine.price}</td>
                    <td style={styles.tableCell}>{medicine.stock} units</td>
                    <td style={styles.tableCell}>{medicine.manufactureDate}</td>
                    <td style={styles.tableCell}>{medicine.expiryDate}</td>
                    <td style={styles.tableCell}>
                      <button style={styles.deleteButton} onClick={() => deleteMedicine(index)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Render distributor management tab
  const renderDistributorsTab = () => {
    return (
      <div>
        <h3>Add Distributor</h3>
        <div style={styles.formContainer}>
          <input 
            type="text" 
            placeholder="Distributor Name" 
            style={styles.inputField} 
            value={distributorName} 
            onChange={(e) => setDistributorName(e.target.value)} 
          />
          <input 
            type="text" 
            placeholder="Phone Number" 
            style={styles.inputField} 
            value={distributorPhone} 
            onChange={(e) => setDistributorPhone(e.target.value)} 
          />
          <input 
            type="text" 
            placeholder="Distributor ID" 
            style={styles.inputField} 
            value={distributorId} 
            onChange={(e) => setDistributorId(e.target.value)} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            style={styles.inputField} 
            value={distributorPassword} 
            onChange={(e) => setDistributorPassword(e.target.value)} 
          />
          <button style={styles.button} onClick={addDistributor}>Add Distributor</button>
        </div>

        <h3>Registered Distributors</h3>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.tableHeader}>Distributor Name</th>
                <th style={styles.tableHeader}>Phone Number</th>
                <th style={styles.tableHeader}>ID</th>
                <th style={styles.tableHeader}>Action</th>
              </tr>
            </thead>
            <tbody>
              {distributors.length === 0 ? (
                <tr>
                  <td colSpan="4" style={styles.tableCell}>No distributors available</td>
                </tr>
              ) : (
                distributors.map((distributor, index) => (
                  <tr key={index}>
                    <td style={styles.tableCell}>{distributor.name}</td>
                    <td style={styles.tableCell}>{distributor.phone || "N/A"}</td>
                    <td style={styles.tableCell}>{distributor.id}</td>
                    <td style={styles.tableCell}>
                      <button style={styles.deleteButton} onClick={() => deleteDistributor(index)}>Remove</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Render pending deliveries tab
  const renderDeliveriesTab = () => {
    return (
      <div>
        <h3>Pending Deliveries</h3>
        <button 
          onClick={refreshOrders} 
          style={{...styles.button, marginBottom: "15px", backgroundColor: "#28a745"}}
        >
          Refresh Orders
        </button>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.tableHeader}>Order ID</th>
                <th style={styles.tableHeader}>Customer</th>
                <th style={styles.tableHeader}>Items</th>
                <th style={styles.tableHeader}>Total Cost</th>
                <th style={styles.tableHeader}>Delivery Address</th>
                <th style={styles.tableHeader}>Status</th>
                <th style={styles.tableHeader}>Assign Distributor</th>
              </tr>
            </thead>
            <tbody>
              {pendingDeliveries.length === 0 ? (
                <tr>
                  <td colSpan="7" style={styles.tableCell}>No pending deliveries</td>
                </tr>
              ) : (
                pendingDeliveries.map((order, index) => (
                  <tr key={index}>
                    <td style={styles.tableCell}>{order.orderId || `#${index + 1000}`}</td>
                    <td style={styles.tableCell}>{order.customer || order.address?.name || "Customer"}</td>
                    <td style={styles.tableCell}>
                      {order.items ? (
                        <div>
                          {order.items.map((item, idx) => (
                            <div key={idx} style={styles.orderItem}>
                              {item.name || item.medicineName}: {item.quantity || 1} × ${item.price}
                            </div>
                          ))}
                        </div>
                      ) : "N/A"}
                    </td>
                    <td style={styles.tableCell}>
                      ${typeof order.totalCost === 'number' ? order.totalCost.toFixed(2) : order.totalCost || "N/A"}
                    </td>
                    <td style={styles.tableCell}>
                      {order.address ? (
                        <div style={styles.addressDetails}>
                          <p style={styles.addressLine}>
                            {order.address.name}, {order.address.phone}
                          </p>
                          <p style={styles.addressLine}>
                            {order.address.village && `${order.address.village}, `}
                            {order.address.mandal && `${order.address.mandal}, `}
                            {order.address.district && `${order.address.district}`}
                          </p>
                          <p style={styles.addressLine}>
                            {order.address.state && `${order.address.state}, `}
                            {order.address.country && `${order.address.country}`}
                          </p>
                          <p style={styles.addressLine}>
                            {order.address.pincode && `PIN: ${order.address.pincode}`}
                          </p>
                        </div>
                      ) : (
                        typeof order.address === 'string' ? order.address : "N/A"
                      )}
                    </td>
                    <td style={styles.tableCell}>
                      <span style={{
                        ...styles.statusBadge,
                        backgroundColor: order.distributorId ? "#28a745" : "#ffc107",
                        color: order.distributorId ? "#fff" : "#212529"
                      }}>
                        {order.distributorId ? `Assigned to ${order.distributorName} `: "Pending"}
                      </span>
                    </td>
                    <td style={styles.tableCell}>
                      {order.distributorId ? (
                        <div style={{fontSize: "13px"}}>
                          Already assigned to {order.distributorName}
                        </div>
                      ) : (
                        <div style={{display: "flex", flexDirection: "column", gap: "5px"}}>
                          <select 
                            value={selectedDistributor} 
                            onChange={(e) => setSelectedDistributor(e.target.value)}
                            style={{...styles.inputField, padding: "5px", fontSize: "13px"}}
                          >
                            <option value="">Select Distributor</option>
                            {distributors.map((dist, idx) => (
                              <option key={idx} value={dist.id}>
                                {dist.name} ({dist.id})
                              </option>
                            ))}
                          </select>
                          <button 
                            style={{...styles.button, padding: "5px", fontSize: "13px"}} 
                            onClick={() => assignDistributor(index)}
                          >
                            Assign
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div style={styles.container}>
      {!isLoggedIn ? (
        <div style={styles.loginContainer}>
          <h2>Wholesaler Login</h2>
          <input 
            type="text" 
            placeholder="Wholesaler ID" 
            style={styles.inputField} 
            value={id} 
            onChange={(e) => setId(e.target.value)} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            style={styles.inputField} 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />
          <button style={styles.button} onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <div>
          <div style={styles.dashboard}>
            <h2>Wholesaler Dashboard</h2>
            <div style={styles.tabs}>
              <button 
                style={activeTab === "medicines" ? {...styles.tabButton, ...styles.activeTab} : styles.tabButton}
                onClick={() => setActiveTab("medicines")}
              >
                Medicines List
              </button>
              <button 
                style={activeTab === "distributors" ? {...styles.tabButton, ...styles.activeTab} : styles.tabButton}
                onClick={() => setActiveTab("distributors")}
              >
                Distributors
              </button>
              <button 
                style={activeTab === "deliveries" ? {...styles.tabButton, ...styles.activeTab} : styles.tabButton}
                onClick={() => setActiveTab("deliveries")}
              >
                Pending Deliveries
              </button>
            </div>
          </div>
          
          <div style={styles.tabContent}>
            {activeTab === "medicines" && renderMedicinesTab()}
            {activeTab === "distributors" && renderDistributorsTab()}
            {activeTab === "deliveries" && renderDeliveriesTab()}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { 
    padding: "20px", 
    fontFamily: "Arial, sans-serif" 
  },
  loginContainer: { 
    display: "flex", 
    flexDirection: "column", 
    alignItems: "center", 
    gap: "10px",
    maxWidth: "400px",
    margin: "0 auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
  },
  dashboard: {
    backgroundColor: "#f8f9fa",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
  },
  tabs: {
    display: "flex",
    borderBottom: "1px solid #dee2e6",
    marginTop: "15px"
  },
  tabButton: {
    padding: "10px 20px",
    border: "none",
    backgroundColor: "transparent",
    cursor: "pointer",
    fontSize: "16px",
    transition: "all 0.3s ease"
  },
  activeTab: {
    borderBottom: "3px solid #007bff",
    color: "#007bff",
    fontWeight: "bold"
  },
  tabContent: {
    padding: "20px 0"
  },
  formContainer: { 
    display: "flex", 
    flexDirection: "column", 
    alignItems: "center", 
    gap: "10px",
    maxWidth: "500px",
    margin: "0 auto",
    padding: "15px",
    border: "1px solid #eee",
    borderRadius: "8px",
    marginBottom: "20px"
  },
  inputField: { 
    width: "100%", 
    padding: "10px", 
    borderRadius: "5px", 
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  button: { 
    padding: "10px 15px", 
    backgroundColor: "#007bff", 
    color: "#fff", 
    border: "none", 
    borderRadius: "5px", 
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s"
  },
  deleteButton: { 
    backgroundColor: "#dc3545", 
    color: "#fff", 
    border: "none", 
    padding: "5px 10px", 
    cursor: "pointer", 
    borderRadius: "5px",
    fontSize: "12px"
  },
  tableContainer: {
    overflowX: "auto"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
    border: "1px solid #dee2e6"
  },
  tableHeader: {
    backgroundColor: "#f8f9fa",
    padding: "12px 15px",
    textAlign: "left",
    borderBottom: "2px solid #dee2e6"
  },
  tableCell: {
    padding: "10px 15px",
    borderBottom: "1px solid #dee2e6"
  },
  orderItem: {
    fontSize: "13px",
    padding: "2px 0"
  },
  addressDetails: {
    fontSize: "13px"
  },
  addressLine: {
    margin: "2px 0"
  },
  statusBadge: {
    backgroundColor: "#ffc107",
    color: "#212529",
    padding: "3px 8px",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: "bold"
  }
};

export default Wholesaler;