const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");

const SECRET = process.env.JWT_SECRET || "neutraglow-dev-secret";
const DB = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/neutraglow";

// Database models
const Product = mongoose.model("Product", new mongoose.Schema({
  id: Number, name: String, category: String, price: Number, image: String,
  description: String, ingredients: String, howToUse: String,
}));
const User = mongoose.model("User", new mongoose.Schema({
  name: String, email: { type: String, unique: true }, password: String,
}));
const Order = mongoose.model("Order", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [{ id: Number, name: String, price: Number, qty: Number }],
  total: Number, phone: String, address: String,
}, { timestamps: true }));

const app = express();
app.use(express.json());

// Custom middleware 1: request logger
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Custom middleware 2: login check
const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    req.userId = jwt.verify(token, SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: "Please log in" });
  }
};

// Products
app.get("/api/products", async (req, res) => {
  res.json(await Product.find().sort("id"));
});

app.get("/api/products/:id", async (req, res) => {
  const product = await Product.findOne({ id: Number(req.params.id) || 0 });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// Register and login
const sendToken = (res, status, user) => {
  const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "1d" });
  res.status(status).json({ token, name: user.name });
};

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ message: "Name, email and a password of 6+ characters are required" });
  }
  if (await User.findOne({ email })) {
    return res.status(400).json({ message: "Email already registered" });
  }
  const hash = await bcrypt.hash(password, 10);
  sendToken(res, 201, await User.create({ name, email, password: hash }));
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: String(email) });
  if (!user || !(await bcrypt.compare(String(password), user.password))) {
    return res.status(401).json({ message: "Wrong email or password" });
  }
  sendToken(res, 200, user);
});

// Orders (only for logged-in users)
app.post("/api/orders", auth, async (req, res) => {
  const { items, phone, address } = req.body || {};
  if (!Array.isArray(items) || items.length === 0 || !phone || !address) {
    return res.status(400).json({ message: "Cart, phone and address are required" });
  }

  // Prices come from the database, not from the browser
  const list = [];
  for (const item of items) {
    const product = await Product.findOne({ id: Number(item?.id) || 0 });
    if (!product || !Number.isInteger(item.qty) || item.qty < 1) {
      return res.status(400).json({ message: "Invalid item in cart" });
    }
    list.push({ id: product.id, name: product.name, price: product.price, qty: item.qty });
  }
  const total = list.reduce((sum, item) => sum + item.price * item.qty, 0);
  const order = await Order.create({ user: req.userId, items: list, total, phone, address });
  res.status(201).json(order);
});

// Frontend pages
app.use(express.static(path.join(__dirname, "../frontend")));

// Connect, add the products the first time, then start
const start = async () => {
  await mongoose.connect(DB);
  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany(require("./products.json"));
  }
  app.listen(3000, () => console.log("Open http://localhost:3000"));
};
start();
