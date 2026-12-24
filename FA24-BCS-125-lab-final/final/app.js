require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: process.env.SESSION_SECRET || "dev-session-secret",
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true },
}));
app.use(flash());

app.use("/api", require("./routes/api"));
app.use("/admin", require("./routes/admin"));
app.use("/", require("./routes/shop"));

// 404 for unknown URLs
app.use((req, res) => res.status(404).render("error", { heading: "Page not found" }));

// Error handler (must be last)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error", { heading: "Something went wrong" });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`Open http://localhost:${port}`));
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB. Check MONGO_URI in .env:", err.message);
    process.exit(1);
  });
