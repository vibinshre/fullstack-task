const db = require("./knex");

async function createTables() {
  const usersExists = await db.schema.hasTable("users");
  if (!usersExists) {
    await db.schema.createTable("users", (table) => {
      table.increments("id").primary();
      table.string("name").notNullable();
      table.string("email").unique().notNullable();
      table.string("password").notNullable();
      table.timestamp("created_at").defaultTo(db.fn.now());
    });
    console.log("✅ Users table created");
  }

  const templatesExists = await db.schema.hasTable("templates");
  if (!templatesExists) {
    await db.schema.createTable("templates", (table) => {
      table.increments("id").primary();
      table.string("name").notNullable();
      table.text("description").notNullable();
      table.string("thumbnail_url").notNullable();
      table.string("category").notNullable();
      table.timestamp("created_at").defaultTo(db.fn.now());
    });
    console.log("✅ Templates table created");
  }

  const favoritesExists = await db.schema.hasTable("favorites");
  if (!favoritesExists) {
    await db.schema.createTable("favorites", (table) => {
      table.increments("id").primary();
      table.integer("user_id").references("id").inTable("users").onDelete("CASCADE");
      table.integer("template_id").references("id").inTable("templates").onDelete("CASCADE");
      table.timestamp("created_at").defaultTo(db.fn.now());
      table.unique(["user_id", "template_id"]);
    });
    console.log("✅ Favorites table created");
  }
}

module.exports = createTables;
