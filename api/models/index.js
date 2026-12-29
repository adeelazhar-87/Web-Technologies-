const { Schema, model } = require("mongoose");
const Product = model("Product", new Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  stock: { type: Number, default: 0, min: 0 }
}, { timestamps: true }));
const Order = model("Order", new Schema({ product: { type: Schema.Types.ObjectId, ref: "Product", required: true }, quantity: { type: Number, default: 1, min: 1 } }));
const User = model("User", new Schema({ username: { type: String, required: true, unique: true }, password: { type: String, required: true }, role: { type: String, enum: ["admin", "staff"], default: "staff" } }));
module.exports = { Product, Order, User };
