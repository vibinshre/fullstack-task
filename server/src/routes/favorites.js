const express = require("express");
const router = express.Router();
const db = require("../db/knex");
const authMiddleware = require("../middleware/auth");

// POST /api/favorites/:templateId - Add to favorites (authenticated)
router.post("/:templateId", authMiddleware, async (req, res) => {
  const { templateId } = req.params;
  const userId = req.user.id;

  try {
    const template = await db("templates").where({ id: templateId }).first();
    if (!template) {
      return res.status(404).json({ message: "Template not found." });
    }

    const existing = await db("favorites")
      .where({ user_id: userId, template_id: templateId })
      .first();

    if (existing) {
      // Toggle off - remove from favorites
      await db("favorites").where({ user_id: userId, template_id: templateId }).delete();
      return res.status(200).json({ message: "Removed from favorites.", favorited: false });
    }

    await db("favorites").insert({ user_id: userId, template_id: templateId });
    return res.status(201).json({ message: "Added to favorites.", favorited: true });
  } catch (err) {
    console.error("Favorites error:", err.message);
    return res.status(500).json({ message: "Failed to update favorites." });
  }
});

// GET /api/favorites - Get all favorited templates for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  const userId = req.user.id;

  try {
    const favorites = await db("favorites")
      .join("templates", "favorites.template_id", "templates.id")
      .where("favorites.user_id", userId)
      .select(
        "templates.id",
        "templates.name",
        "templates.description",
        "templates.thumbnail_url",
        "templates.category",
        "favorites.created_at as favorited_at"
      )
      .orderBy("favorites.created_at", "desc");

    return res.status(200).json({ favorites });
  } catch (err) {
    console.error("Get favorites error:", err.message);
    return res.status(500).json({ message: "Failed to fetch favorites." });
  }
});

module.exports = router;
