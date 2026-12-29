const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
let id = 0;
app.get("/api/courses", (req, res) => res.json([{ id: 1, title: "Mobile Repair Basics" }, { id: 2, title: "Online Selling" }]));
app.post("/api/registrations", (req, res) => res.status(201).json({ id: ++id, ...req.body }));
app.listen(3007, () => console.log("Lab 7: http://localhost:3007/courses.html"));
