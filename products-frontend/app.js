import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("❌ Failed to fetch products. Please try again later.");
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading products...</h2>;
  if (error) return <h3 style={{ color: "red", textAlign: "center" }}>{error}</h3>;

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>🛍️ Product List</h1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        {products.map((product) => (
          <div key={product.id}
               style={{
                 border: "1px solid #ccc",
                 borderRadius: "10px",
                 padding: "15px",
                 backgroundColor: "#f9f9f9",
                 boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
               }}>
            <h3>{product.name}</h3>
            <p>💰 Price: ₹{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
