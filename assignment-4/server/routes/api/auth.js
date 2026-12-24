const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../../models/User");
const requireLogin = require("../../middlewares/auth");

const router = express.Router();

const publicUser = (user) => ({ id: user.id, name: user.name, email: user.email });

const isText = (value) => typeof value === "string" && value.trim() !== "";

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body || {};

  try {
    if (![name, email, password].every(isText)) {
      return res.status(400).json({ msg: "Name, email and password are required" });
    }
    if (password.length < 8) {
      return res.status(400).json({ msg: "Password must be at least 8 characters long" });
    }
    if (await User.findOne({ email: email.trim().toLowerCase() })) {
      return res.status(400).json({ msg: "This email is already registered" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash });
    req.session.userId = user.id;
    res.status(201).json(publicUser(user));
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};

  try {
    const user = isText(email) && (await User.findOne({ email: email.trim().toLowerCase() }));
    const isMatch = user && isText(password) && (await bcrypt.compare(password, user.password));

    if (!isMatch) {
      return res.status(401).json({ msg: "Invalid email or password" });
    }
    req.session.userId = user.id;
    res.json(publicUser(user));
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ msg: "Server error" });
    }
    res.json({ msg: "Logged out" });
  });
});

router.get("/me", requireLogin, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }
    res.json(publicUser(user));
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
