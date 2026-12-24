const router = require("express").Router();
const { isValidObjectId } = require("mongoose");
const Product = require("../models/Product");

// Personal numbers from roll number 25
const N = 25;
const S = (N % 4) + 4; // products per page
const L = (N % 6) + 2; // low stock limit

const sorts = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: -1 },
};

router.get("/", async (req, res) => {
  const query = {
    q: String(req.query.q || "").trim(),
    category: String(req.query.category || ""),
    sort: Object.hasOwn(sorts, req.query.sort) ? req.query.sort : "newest",
  };
  const filter = {};
  if (query.q) {
    const safe = query.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.name = { $regex: safe, $options: "i" };
  }
  if (query.category) filter.category = query.category;

  const total = await Product.countDocuments(filter);
  const pages = Math.max(1, Math.ceil(total / S));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(req.query.page)) || 1));
  const products = await Product.find(filter).sort(sorts[query.sort]).skip((page - 1) * S).limit(S);

  res.render("index", {
    products, total, pages, page, query, L,
    categories: await Product.distinct("category"),
    storeEmpty: (await Product.countDocuments()) === 0,
    link: (n) => "/?" + new URLSearchParams({ ...query, page: n }),
  });
});

router.get("/products/:id", async (req, res) => {
  const product = isValidObjectId(req.params.id) && (await Product.findById(req.params.id));
  if (!product) return res.status(404).render("error", { heading: "Product not found" });
  res.render("product", { product, title: `${product.name} - NeutraGlow` });
});

for (const page of ["cart", "checkout", "login", "register"]) {
  router.get(`/${page}`, (req, res) => res.render(page));
}

module.exports = router;
