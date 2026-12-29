const { Product } = require("../models");
const FIELDS = ["name", "price", "category", "stock"];
const pick = body => Object.fromEntries(FIELDS.filter(f => body?.[f] !== undefined).map(f => [f, body[f]]));
const ok = (res, data, status = 200, extra = {}) => res.status(status).json({ success: true, data, ...extra });
const missing = res => res.status(404).json({ success: false, error: "Product not found" });
const str = v => typeof v === "string" ? v : "";
const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

exports.getAll = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const filter = {};
  if (str(req.query.search)) filter.name = { $regex: escapeRegex(str(req.query.search)), $options: "i" };
  if (str(req.query.category)) filter.category = str(req.query.category);
  const [items, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Product.countDocuments(filter)
  ]);
  ok(res, items, 200, { meta: { total, page, pages: Math.ceil(total / limit) } });
};
exports.getOne = async (req, res) => { const p = await Product.findById(req.params.id); p ? ok(res, p) : missing(res); };
exports.create = async (req, res) => ok(res, await Product.create(pick(req.body)), 201);
exports.update = async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
  p ? ok(res, p) : missing(res);
};
exports.remove = async (req, res) => { const p = await Product.findByIdAndDelete(req.params.id); p ? ok(res, {}) : missing(res); };
