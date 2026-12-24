const express = require("express");
const mongoose = require("mongoose");
const config = require("config");
const path = require("path");
const session = require("express-session");
const logger = require("./middlewares/logger");
const productRoutes = require("./routes/api/products");
const authRoutes = require("./routes/api/auth");
const orderRoutes = require("./routes/api/orders");

const app = express();
const PORT = config.get("port");

mongoose
  .connect(config.get("mongoURI"))
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
app.use(express.static(path.join(__dirname, "../client")));
app.use(
  session({
    secret: config.get("sessionSecret"),
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 30 * 60 * 1000 },
  })
);

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

app.use((req, res) => {
  res.status(404).json({ msg: "Not found" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
