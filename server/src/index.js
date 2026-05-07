require("dotenv").config();
const express = require("express");
const cors = require("cors");
const createTables = require("./db/migrations");

const authRoutes = require("./routes/auth");
const templateRoutes = require("./routes/templates");
const favoriteRoutes = require("./routes/favorites");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/favorites", favoriteRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Mini SaaS Template Store API is running 🚀" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ message: "Internal server error." });
});

// Init DB then start server
createTables()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to initialize database:", err.message);
    process.exit(1);
  });
