import React, { useEffect, useState } from "react";

function ProductList({ cart, setCart }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3001/api/products")
      .then(res => res.json())
      .then(setProducts);
  }, []);

  function addToCart(id) {
    fetch("http://localhost:3001/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    })
      .then(res => res.json())
      .then(product => setCart([...cart, product]));
  }

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - ₹{p.price}
            <button 
              disabled={cart.find(item => item.id === p.id)}
              onClick={() => addToCart(p.id)}>
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ProductList;
