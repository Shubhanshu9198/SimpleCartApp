const express = require('express');
const cors = require('cors');
const products = require('./data');
const app = express();
app.use(cors());
app.use(express.json());

let cart = [];

app.get('/api/products', (req, res) => res.json(products));
app.get('/api/cart', (req, res) => res.json(cart));

app.post('/api/cart', (req, res) => {
  const product = products.find(p => p.id === req.body.id);
  if (product && !cart.find(p => p.id === product.id)) {
    cart.push(product);
    return res.json(product);
  }
  res.status(400).json({ error: "Product not found or already added!" });
});

app.delete('/api/cart/:id', (req, res) => {
  cart = cart.filter(p => p.id !== parseInt(req.params.id));
  res.json({ success: true });
});

app.listen(3001, () => console.log('Backend running on port 3001'));
