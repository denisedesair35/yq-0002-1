const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let nextId = 4;
const products = [
  { id: 1, name: '苹果', quantity: 50, price: 5.5 },
  { id: 2, name: '香蕉', quantity: 30, price: 3.0 },
  { id: 3, name: '橙子', quantity: 20, price: 4.8 }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/products', (req, res) => {
  const { name, quantity, price } = req.body;
  if (!name || quantity == null || price == null) {
    return res.status(400).json({ error: '请提供完整的商品信息（名称、数量、价格）' });
  }
  if (quantity < 0 || price < 0) {
    return res.status(400).json({ error: '数量和价格不能为负数' });
  }
  const product = { id: nextId++, name, quantity: Number(quantity), price: Number(price) };
  products.push(product);
  res.status(201).json(product);
});

app.post('/api/products/:id/sell', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ error: '商品不存在' });
  }
  if (product.quantity <= 0) {
    return res.status(400).json({ error: '库存不足，无法售出' });
  }
  product.quantity -= 1;
  res.json(product);
});

app.listen(PORT, () => {
  console.log(`库存管理系统已启动：http://localhost:${PORT}`);
});
