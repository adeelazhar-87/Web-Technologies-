const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const page = body => `<nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/services">Services</a> | <a href="/contact">Contact</a> | <a href="/register">Register</a></nav>${body}`;
const posts = [{ id: 1, title: "Battery care", body: "Avoid heat." }, { id: 2, title: "Screen safety", body: "Use a protector." }];
let products = [{ id: 1, name: "Nova X1", category: "phone", price: 49999 }, { id: 2, name: "Aero Buds", category: "audio", price: 6999 }];
let nextId = 3;
app.get("/", (req, res) => res.send(page("<h1>Mobile Hub Blog</h1>" + posts.map(p => `<p><a href="/post/${p.id}">${p.title}</a></p>`).join(""))));
app.get("/about", (req, res) => res.send(page("<h1>About</h1><p>We sell phones.</p>")));
app.get("/services", (req, res) => res.send(page("<h1>Services</h1><p>Sales, repair, delivery.</p>")));
app.get("/post/:id", (req, res) => { const p = posts.find(x => x.id === +req.params.id); p ? res.send(page(`<h1>${p.title}</h1><p>${p.body}</p>`)) : res.status(404).send(page("<p>Post not found</p>")); });
app.get("/contact", (req, res) => res.send(page('<h1>Feedback</h1><form method="post" action="/feedback"><input name="name" placeholder="Name" required><textarea name="message" required></textarea><button>Send</button></form>')));
app.post("/feedback", (req, res) => res.send(page(`<p>Thanks, ${esc(req.body.name)}.</p>`)));
// Registration. Change method="post" to "get" to compare: data then arrives in req.query.
app.get("/register", (req, res) => res.send(page('<h1>Register</h1><form method="post" action="/sending"><input name="name" placeholder="Name"><input name="email" type="email" placeholder="Email"><button>Submit</button></form>')));
app.get("/sending", (req, res) => res.json(req.query));
app.post("/sending", (req, res) => res.json(req.body));
// Search
app.get("/search", (req, res) => {
  const { term = "", category = "" } = req.query;
  const found = products.filter(p => p.name.toLowerCase().includes(String(term).toLowerCase()) && (!category || p.category === category));
  res.json(found.length ? found : { message: "No products found" });
});
// CRUD
const find = req => products.find(p => p.id === +req.params.id);
const missing = res => res.status(404).json({ error: "Not found" });
app.get("/products", (req, res) => res.json(products));
app.get("/products/:id", (req, res) => find(req) ? res.json(find(req)) : missing(res));
app.post("/products", (req, res) => { const p = { ...req.body, id: nextId++ }; products.push(p); res.status(201).json(p); });
app.put("/products/:id", (req, res) => { const p = find(req); if (!p) return missing(res); Object.assign(p, req.body, { id: p.id }); res.json(p); });
app.delete("/products/:id", (req, res) => { const p = find(req); if (!p) return missing(res); products = products.filter(x => x !== p); res.json(p); });
app.listen(3009, () => console.log("Lab 9: http://localhost:3009"));
