/* API versioning (Lab 12, Task 3): routes live under /api/v1. If the response shape
   changes later, it can ship as /api/v2 while old clients keep using v1. */
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");
const mongoSanitize = require("express-mongo-sanitize");

if (!process.env.JWT_SECRET) { console.error("Set JWT_SECRET in .env"); process.exit(1); }
const app = express();
app.use(helmet());
app.use(cors({ origin: "http://localhost:5173", methods: ["GET", "POST", "PUT", "DELETE"] }));
app.use(express.json());
// express-mongo-sanitize's app.use() form breaks on Express 5, so sanitize the body directly
app.use((req, res, next) => { if (req.body) mongoSanitize.sanitize(req.body); next(); });
app.use("/api/v1", require("./routes"));
app.use((req, res) => res.status(404).json({ success: false, error: "Route not found" }));
app.use((err, req, res, next) => {
  if (err.name === "ValidationError" || err.name === "CastError" || err.code === 11000 || err.type === "entity.parse.failed")
    return res.status(400).json({ success: false, error: err.code === 11000 ? "Already exists" : err.message });
  console.error(err.stack);
  res.status(500).json({ success: false, error: "Internal server error" });
});
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mobilehub")
  .then(() => app.listen(3000, () => console.log("API: http://localhost:3000/api/v1/products")))
  .catch(err => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
