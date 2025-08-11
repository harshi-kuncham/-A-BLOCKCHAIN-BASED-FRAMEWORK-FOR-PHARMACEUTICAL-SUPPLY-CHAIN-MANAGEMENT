import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const styles = {
  customerContainer: { padding: "20px", textAlign: "center" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    backgroundColor: "#f8f9fa",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
    zIndex: "1000",
  },
  searchBar: { flex: "1", maxWidth: "400px", padding: "8px", borderRadius: "5px", border: "1px solid #ccc", textAlign: "center" },
  icons: { display: "flex", gap: "15px", fontSize: "20px", cursor: "pointer" },
  logoutButton: { padding: "8px 15px", backgroundColor: "#dc3545", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  formContainer: { display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", marginTop: "50px" },
  inputField: { width: "250px", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" },
  button: { width: "150px", padding: "10px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  link: { color: "#007bff", cursor: "pointer", marginTop: "10px" },
  medicineList: { marginTop: "20px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "15px" },
  medicineCard: { padding: "10px", border: "1px solid #ccc", borderRadius: "5px", textAlign: "center", width: "200px" },
};

const Customer = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];
    setMedicines(storedMedicines);
  }, []);

  const handleSignup = () => {
    if (!username || !email || !phone || !password || !confirmPassword) {
      alert("All fields are required!");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    if (customers.find(user => user.email === email)) {
      alert("Email already registered. Please log in.");
      return;
    }
    const newCustomer = { username, email, phone, password };
    customers.push(newCustomer);
    localStorage.setItem("customers", JSON.stringify(customers));
    alert("Account created successfully! Please login.");
    setIsLogin(true);
  };

  const handleLogin = () => {
    const customers = JSON.parse(localStorage.getItem("customers")) || [];
    const user = customers.find(user => user.email === email && user.password === password);
    if (user) {
      setIsLoggedIn(true);
      setUsername(user.username);
    } else {
      alert("Invalid Email or Password!");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setEmail("");
    setPassword("");
    navigate("/");
  };

  const addToCart = (medicine) => {
    const updatedCart = [...cart, medicine];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div style={styles.customerContainer}>
      {isLoggedIn && (
        <div style={styles.header}>
          <input type="text" placeholder="Search medicines..." style={styles.searchBar} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          <div style={styles.icons}>
            <span onClick={() => navigate("/cart")}>🛒</span>
            <span onClick={() => alert(`Profile: ${username}`)}>👤</span>
          </div>
          <button style={styles.logoutButton} onClick={handleLogout}>Logout</button>
        </div>
      )}

      {!isLoggedIn ? (
        <div style={styles.formContainer}>
          <h2>{isLogin ? "Customer Login" : "Create Account"}</h2>
          {!isLogin && (
            <>
              <input type="text" placeholder="Username" style={styles.inputField} onChange={(e) => setUsername(e.target.value)} />
              <input type="email" placeholder="Email" style={styles.inputField} onChange={(e) => setEmail(e.target.value)} />
              <input type="tel" placeholder="Phone Number" style={styles.inputField} onChange={(e) => setPhone(e.target.value)} />
            </>
          )}
          {isLogin && <input type="email" placeholder="Email" style={styles.inputField} onChange={(e) => setEmail(e.target.value)} />}
          <input type="password" placeholder="Password" style={styles.inputField} onChange={(e) => setPassword(e.target.value)} />
          {!isLogin && <input type="password" placeholder="Re-enter Password" style={styles.inputField} onChange={(e) => setConfirmPassword(e.target.value)} />}
          {isLogin ? (
            <>
              <button style={styles.button} onClick={handleLogin}>Login</button>
              <p style={styles.link} onClick={() => setIsLogin(false)}>Don't have an account? Create one</p>
            </>
          ) : (
            <>
              <button style={styles.button} onClick={handleSignup}>Create Account</button>
              <p style={styles.link} onClick={() => setIsLogin(true)}>Already have an account? Login</p>
            </>
          )}
        </div>
      ) : (
        <div style={styles.medicineList}>
          {medicines.filter(medicine => medicine.name.toLowerCase().includes(searchQuery.toLowerCase())).map(medicine => (
            <div key={medicine.id} style={styles.medicineCard}>
              <h1>{medicine.name}</h1>
              <p>Price:{medicine.price}</p>
              <p>Expiry Date:{medicine.expiryDate}</p>
              <button onClick={() => addToCart(medicine)}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Customer;