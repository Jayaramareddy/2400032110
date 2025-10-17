import React, { useState } from "react";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Headphones",
      price: "₹1499",
      short: "Bluetooth sound system",
      image: "https://via.placeholder.com/300x200?text=Headphones",
      desc: "High-quality wireless headphones with noise cancellation and long battery life."
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2999",
      short: "Fitness and health tracker",
      image: "https://via.placeholder.com/300x200?text=Smart+Watch",
      desc: "Tracks steps, sleep, and heart rate. Connects easily to your phone."
    },
    {
      id: 3,
      name: "Laptop Bag",
      price: "₹899",
      short: "Durable waterproof bag",
      image: "https://via.placeholder.com/300x200?text=Laptop+Bag",
      desc: "Strong, lightweight, and padded bag suitable for laptops up to 15 inches."
    }
  ];

  return (
    <div style={styles.box}>
      <h2>KL University Online Store</h2>

      <div style={styles.list}>
        {products.map((item) => (
          <div
            key={item.id}
            style={styles.card}
            onClick={() => setSelectedProduct(item)}
          >
            <h3>{item.name}</h3>
            <p>{item.short}</p>
            <b>{item.price}</b>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div style={styles.overlay}>
          <div style={styles.popup}>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              style={styles.image}
            />
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.desc}</p>
            <h3>{selectedProduct.price}</h3>
            <button style={styles.button} onClick={() => setSelectedProduct(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  box: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },
  list: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
  },
  card: {
    background: "#f1f1f1",
    padding: "15px",
    borderRadius: "8px",
    width: "200px",
    cursor: "pointer",
    transition: "0.3s",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  popup: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "350px",
    textAlign: "center",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  button: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default App;
