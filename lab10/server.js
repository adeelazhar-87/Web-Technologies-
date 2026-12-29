const express = require("express");
const session = require("express-session");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use((req, res, next) => { console.log(req.method, req.url); next(); });
app.use(session({ secret: process.env.SESSION_SECRET || "dev-only-secret", resave: false, saveUninitialized: false, cookie: { maxAge: 15 * 60 * 1000 } }));
// fictional demo accounts for the lab
const users = { admin: { password: "1234", role: "admin" }, guest: { password: "guest", role: "guest" } };
app.get("/login", (req, res) => res.send('<form method="post"><input name="username" placeholder="Username"><input type="password" name="password" placeholder="Password"><button>Login</button></form>'));
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const u = Object.hasOwn(users, username) ? users[username] : null;
  if (!u || u.password !== password) return res.status(401).send('Invalid. <a href="/login">Try again</a>');
  req.session.user = { name: username, role: u.role };
  res.redirect("/dashboard");
});
const requireLogin = (req, res, next) => req.session.user ? next() : res.redirect("/login");
const requireAdmin = (req, res, next) => req.session.user.role === "admin" ? next() : res.status(403).send("Forbidden");
app.get("/dashboard", requireLogin, (req, res) => res.send(`Welcome, ${req.session.user.name}. <a href="/logout">Logout</a>`));
app.get("/admin/reports", requireLogin, requireAdmin, (req, res) => res.json({ sales: 24 }));
app.get("/logout", (req, res) => req.session.destroy(() => res.redirect("/login")));
app.post("/cart/add", (req, res) => { if (!req.body?.item) return res.status(400).json({ error: "item required" }); (req.session.cart ||= []).push(req.body.item); res.json(req.session.cart); });
app.get("/cart", (req, res) => res.json(req.session.cart || []));
app.post("/cart/clear", (req, res) => { req.session.cart = []; res.json([]); });
const hits = new Map();
function limit(req, res, next) {
  const now = Date.now();
  const recent = (hits.get(req.ip) || []).filter(t => now - t < 10000);
  recent.push(now); hits.set(req.ip, recent);
  recent.length > 5 ? res.status(429).send("Too Many Requests") : next();
}
app.get("/search", limit, (req, res) => res.send("Search results"));
app.use((err, req, res, next) => { console.error(err.message); res.status(500).json({ error: "Something went wrong" }); });
app.listen(3010, () => console.log("Lab 10: http://localhost:3010/login"));
