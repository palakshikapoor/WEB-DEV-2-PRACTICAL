

import './App.css'
import React, { useEffect, useState } from "react";

export default function App() {
  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);

  // Fetch products from API
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  
  const visibleProducts = products.slice(index, index + 4);

  
  const next = () => {
    if (index + 4 < products.length) {
      setIndex(index + 4);
    }
  };

  
  const prev = () => {
    if (index - 4 >= 0) {
      setIndex(index - 4);
    }
  };

  return (
    <div>
      <h2>Product Images</h2>

      {visibleProducts.map((product) => (
        <img
          key={product.id}
          src={product.thumbnail}
          alt="product"
          width="150"
        />
      ))}

      <br /><br />

      <button onClick={prev}>Previous</button>
      <button onClick={next}>Next</button>
    </div>
  );
}

