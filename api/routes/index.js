const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const c = require("../controllers/products");
const { requireAuth, requireAdmin } = require("../middleware/auth");
const { User, Order, Product } = require("../models");

const loginLimiter = rateLimit({ windowMs: 10 * 60 * 1000, max: 5, message: { success: false, error: "Too many login attempts, try again later." } });
const valid = (u, p) => typeof u === "string" && typeof p === "string";

router.post("/auth/register", async (req, res) => {
  const { username, password } = req.body || {};
  if (!valid(username, password) || !username || password.length < 8) return res.status(400).json({ success: false, error: "Username and 8+ character password required" });
  const user = await User.create({ username, password: await bcrypt.hash(password, 10) }); // role is always staff
  res.status(201).json({ success: true, data: { id: user._id, username } });
});
router.post("/auth/login", loginLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!valid(username, password)) return res.status(400).json({ success: false, error: "Invalid input" });
  const user = await User.findOne({ username });
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success: false, error: "Invalid credentials" });
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || "2m" });
  res.json({ success: true, data: { token, role: user.role } });
});

router.get("/products", c.getAll);
router.get("/products/:id", c.getOne);
router.post("/products", requireAuth, c.create);
router.put("/products/:id", requireAuth, c.update);
router.delete("/products/:id", requireAuth, requireAdmin, c.remove);

router.post("/orders", async (req, res) => {
  const { product, quantity } = req.body || {};
  if (typeof product !== "string" || !(await Product.findById(product))) return res.status(400).json({ success: false, error: "Unknown product" });
  res.status(201).json({ success: true, data: await Order.create({ product, quantity }) });
});
router.get("/orders/:id", async (req, res) => {
  const order = await Order.findById(req.params.id).populate("product");
  order ? res.json({ success: true, data: order }) : res.status(404).json({ success: false, error: "Order not found" });
});
module.exports = router;
