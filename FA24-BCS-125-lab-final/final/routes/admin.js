const router = require("express").Router();
const { isValidObjectId } = require("mongoose");
const Product = require("../models/Product");
const requireAdmin = require("../middleware/requireAdmin");

router.get("/login", (req, res) => {
  res.render("admin/login", { error: null, messages: req.flash("info") });
});

router.post("/login", (req, res) => {
  const { password } = req.body || {};
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render("admin/login", { error: "Wrong password" });
  }
  req.session.isAdmin = true;
  res.redirect("/admin/products");
});

router.use(requireAdmin); // everything below needs a logged-in admin

router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/admin/login");
  });
});

const fields = ["name", "price", "stock", "category", "image", "description", "ingredients", "howToUse"];

// Take only the allowed fields; an empty stock means the default (10)
const readForm = (body = {}) => {
  const data = Object.fromEntries(fields.map((f) => [f, body[f] ?? ""]));
  if (data.stock === "") data.stock = 10;
  return data;
};

const showForm = (res, id, values, errors = [], status = 200) =>
  res.status(status).render("admin/form", {
    heading: id ? "Edit product" : "New product",
    action: id ? `/admin/products/${id}` : "/admin/products",
    categories: Product.categories,
    values, errors,
  });

const validationFailed = (res, err, id, values) => {
  if (!["ValidationError", "CastError"].includes(err.name)) throw err;
  const errors = err.errors ? Object.values(err.errors).map((e) => e.message) : [err.message];
  showForm(res, id, values, errors, 422);
};

const notFound = (res) => res.status(404).render("error", { heading: "Product not found" });

router.param("id", (req, res, next, id) => (isValidObjectId(id) ? next() : notFound(res)));

router.get("/products", async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.render("admin/list", { products, messages: req.flash("success") });
});

router.get("/products/new", (req, res) => showForm(res, null, { stock: 10 }));

router.post("/products", async (req, res) => {
  const data = readForm(req.body);
  try {
    await Product.create(data);
  } catch (err) {
    return validationFailed(res, err, null, data);
  }
  req.flash("success", "Product created");
  res.redirect("/admin/products");
});

router.get("/products/:id/edit", async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return notFound(res);
  showForm(res, product.id, product);
});

router.post("/products/:id", async (req, res) => {
  const data = readForm(req.body);
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, data, { runValidators: true });
    if (!product) return notFound(res);
  } catch (err) {
    return validationFailed(res, err, req.params.id, data);
  }
  req.flash("success", "Product updated");
  res.redirect("/admin/products");
});

router.post("/products/:id/delete", async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return notFound(res);
  req.flash("success", "Product deleted");
  res.redirect("/admin/products");
});

module.exports = router;
