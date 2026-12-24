const express = require("express");
const app = express();

const products = [
  { id: 1, name: "Keyboard", price: 2500 },
  { id: 2, name: "Mouse", price: 1200 },
  { id: 3, name: "Headphones", price: 3500 },
  { id: 4, name: "USB Drive", price: 900 },
  { id: 5, name: "Webcam", price: 4800 }
];

app.get("/api/products", (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.status(200).json(products);
});

app.listen(3000, () => console.log("http://localhost:3000/api/products"));
