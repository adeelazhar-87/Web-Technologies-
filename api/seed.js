require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { Product, User } = require("./models");
const list = [["Nova X1","phone",49999],["Pixelon 8","phone",89999],["Orbit Lite","phone",27999],["Zen Pro","phone",119999],["Aero Buds","audio",6999],["Bass Headset","audio",8499],["Volt Charger","accessory",2499],["USB-C Cable","accessory",799]];
(async () => {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mobilehub");
  await Product.deleteMany({});
  await Product.insertMany(list.map(([name, category, price]) => ({ name, category, price, stock: 10 })));
  const password = process.env.ADMIN_PASSWORD;
  if (password) await User.updateOne({ username: "admin" }, { password: await bcrypt.hash(password, 10), role: "admin" }, { upsert: true });
  console.log(`Inserted ${list.length} products. Admin ${password ? "ready" : "skipped (set ADMIN_PASSWORD)"}.`);
  await mongoose.disconnect();
})().catch(e => { console.error(e.message); process.exit(1); });
