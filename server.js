 // ✅ Simple Express backend (no database)
// Serves your existing frontend files (HTML, CSS, JS)

const express = require("express");
const path = require("path");
const app = express();

// 🟢 Render uses its own PORT (not 3000)
const PORT = process.env.PORT || 3000;

// Middleware to serve static files
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Optional: Example in-memory data
let libraryData = { books: [], members: [], history: [] };

// ✅ Route to get data (optional)
app.get("/api/data", (req, res) => {
  res.json(libraryData);
});

// ✅ Route to save data (optional)
app.post("/api/save", (req, res) => {
  libraryData = req.body;
  res.json({ message: "Data saved in memory (no DB used)" });
});

// ✅ Root route test
app.get("/", (req, res) => {
  res.send("✅ Library Backend is running on Render!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
