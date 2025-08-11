import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const styles = {
  cartContainer: {
    padding: "20px",
    textAlign: "center",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },
  th: {
    border: "1px solid #ddd",
    padding: "8px",
    backgroundColor: "#f2f2f2",
  },
  td: {
    border: "1px solid #ddd",
    padding: "8px",
  },
  addressContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "300px",
    margin: "20px auto",
  },
  logoutButton: {
    position: "absolute",
    top: "10px",
    right: "10px",
    padding: "10px 15px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    village: "",
    mandal: "",
    district: "",
    state: "",
    country: "",
    pincode: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemMap = {};
    storedCart.forEach((item) => {
      if (itemMap[item.name]) {
        itemMap[item.name].quantity += 1;
      } else {
        itemMap[item.name] = { ...item, quantity: 1 };
      }
    });
    setCart(Object.values(itemMap));
  }, []);

  const handleBuy = () => {
    if (!address.name || !address.phone || !address.pincode) {
      alert("Please fill in all required address fields.");
      return;
    }
    const order = {
      items: cart,
      totalCost: cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
      address,
    };
    const wholesalerOrders = JSON.parse(localStorage.getItem("wholesalerOrders")) || [];
    wholesalerOrders.push(order);
    localStorage.setItem("wholesalerOrders", JSON.stringify(wholesalerOrders));
    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    setCart([]);
  };

  return (
    <div style={styles.cartContainer}>
      <button style={styles.logoutButton} onClick={() => navigate("/")}>Logout</button>
      <h2>Cart</h2>
      {cart.length > 0 ? (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Quantity</th>
              <th style={styles.th}>Cost</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => (
              <tr key={index}>
                <td style={styles.td}>{index + 1}</td>
                <td style={styles.td}>{item.name}</td>
                <td style={styles.td}>{item.quantity}</td>
                <td style={styles.td}>${item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No items in cart</p>
      )}

      <h3>Total Cost: ${cart.reduce((acc, item) => acc + item.price * item.quantity, 0)}</h3>

      <div style={styles.addressContainer}>
        <input type="text" placeholder="Name" onChange={(e) => setAddress({ ...address, name: e.target.value })} />
        <input type="text" placeholder="Phone" onChange={(e) => setAddress({ ...address, phone: e.target.value })} />
        <input type="text" placeholder="Village" onChange={(e) => setAddress({ ...address, village: e.target.value })} />
        <input type="text" placeholder="Mandal" onChange={(e) => setAddress({ ...address, mandal: e.target.value })} />
        <input type="text" placeholder="District" onChange={(e) => setAddress({ ...address, district: e.target.value })} />
        <input type="text" placeholder="State" onChange={(e) => setAddress({ ...address, state: e.target.value })} />
        <input type="text" placeholder="Country" onChange={(e) => setAddress({ ...address, country: e.target.value })} />
        <input type="text" placeholder="Pincode" onChange={(e) => setAddress({ ...address, pincode: e.target.value })} />
      </div>

      <button onClick={handleBuy}>Buy</button>
    </div>
  );
};

export default Cart;