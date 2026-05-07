const express = require("express");
const router = express.Router();
const db = require("../db/knex");

// GET /api/templates/categories/all — must be before /:id
router.get("/categories/all", async (req, res) => {
  try {
    const rows = await db("templates").distinct("category").orderBy("category");
    const categories = rows.map((r) => r.category);
    return res.status(200).json({ categories });
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch categories." });
  }
});

// GET /api/templates
router.get("/", async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = db("templates").select("*");

    if (category) {
      query = query.where({ category });
    }

    if (search) {
      const term = search.toLowerCase();
      query = query.where(function () {
        this.whereRaw("LOWER(name) LIKE ?", [`%${term}%`])
            .orWhereRaw("LOWER(description) LIKE ?", [`%${term}%`]);
      });
    }

    const templates = await query.orderBy("created_at", "desc");
    return res.status(200).json({ templates });
  } catch (err) {
    console.error("Get templates error:", err.message);
    return res.status(500).json({ message: "Failed to fetch templates." });
  }
});

// GET /api/templates/:id
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const template = await db("templates").where({ id }).first();
    if (!template) {
      return res.status(404).json({ message: "Template not found." });
    }
    return res.status(200).json({ template });
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch template." });
  }
});

module.exports = router;
