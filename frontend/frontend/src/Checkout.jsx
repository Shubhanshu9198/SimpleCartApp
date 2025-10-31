import React from "react";
function Checkout({ cart }) {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Order placed!");
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2>Checkout</h2>
      <input placeholder="Name" required />
      <input placeholder="Address" required />
      <button type="submit">Submit Order</button>
    </form>
  );
}
export default Checkout;
