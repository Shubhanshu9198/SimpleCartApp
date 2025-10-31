import React from "react";

function Cart({ cart, setCart }) {
  function removeFromCart(id) {
    fetch(`http://localhost:3001/api/cart/${id}`, { method: "DELETE" })
      .then(() => setCart(cart.filter(item => item.id !== id)));
  }
  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {cart.map(item => (
          <li key={item.id}>
            {item.name} - ₹{item.price}
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Cart;
