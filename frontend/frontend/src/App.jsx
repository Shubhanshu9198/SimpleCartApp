import React, { useState } from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";
import Checkout from "./Checkout";
import "./App.css";

function App() {
  const [route, setRoute] = useState("shop");
  const [cart, setCart] = useState([]);

  return (
    <div className="container">
      <h1>SimpleCartApp</h1>
      <nav>
        <button onClick={() => setRoute("shop")}>Shop</button>
        <button onClick={() => setRoute("cart")}>Cart</button>
        <button onClick={() => setRoute("checkout")}>Checkout</button>
      </nav>

      {route === "shop" && <ProductList setCart={setCart} cart={cart} />}
      {route === "cart" && <Cart cart={cart} setCart={setCart} />}
      {route === "checkout" && <Checkout cart={cart} />}
    </div>
  );
}

export default App;

