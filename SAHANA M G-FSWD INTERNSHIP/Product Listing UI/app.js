import React, { useState } from "react";

function App() {
  const products = [
    { name: "Shirt", category: "Clothing" },
    { name: "Laptop", category: "Electronics" },
    { name: "Shoes", category: "Clothing" }
  ];

  const [filter, setFilter] = useState("All");

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter(p => p.category === filter);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Product Listing</h1>

      {/* Filters */}
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Clothing")}>Clothing</button>
      <button onClick={() => setFilter("Electronics")}>Electronics</button>

      {/* Product Cards */}
      <div>
        {filteredProducts.map((p, index) => (
          <div key={index} style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px"
          }}>
            <h3>{p.name}</h3>
            <p>{p.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;