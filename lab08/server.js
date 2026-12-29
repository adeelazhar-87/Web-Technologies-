// Weather needs a free key: set OPENWEATHER_KEY before starting.
const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.post("/api/upload", (req, res) => {
  const { name, price, description } = req.body;
  if (!name || !description || !(Number(price) > 0)) return res.status(400).json({ message: "Invalid product." });
  res.status(201).json({ message: `${name} uploaded.` });
});
app.get("/api/posts", (req, res) => res.json([{ id: 1, title: "New phones this week" }, { id: 2, title: "Winter sale" }, { id: 3, title: "Warranty guide" }]));
app.get("/api/weather", async (req, res) => {
  const key = process.env.OPENWEATHER_KEY;
  if (!key) return res.status(503).json({ message: "Set OPENWEATHER_KEY on the server." });
  try {
    const r = await fetch(`https://api.openweathermap.org/data/2.5/weather?units=metric&q=${encodeURIComponent(req.query.city || "")}&appid=${key}`);
    if (!r.ok) return res.status(r.status).json({ message: "City not found or key invalid." });
    const d = await r.json();
    res.json({ city: d.name, temp: d.main.temp, description: d.weather[0].description });
  } catch { res.status(502).json({ message: "Weather service unreachable." }); }
});
app.listen(3008, () => console.log("Lab 8: http://localhost:3008/upload.html"));
