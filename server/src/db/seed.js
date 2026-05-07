require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });
const db = require("./knex");
const createTables = require("./migrations");

const templates = [
  {
    name: "Startup Landing Page",
    description: "A clean and modern landing page for startups. Includes hero section, features, pricing, and contact form.",
    thumbnail_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    category: "Landing Page",
  },
  {
    name: "SaaS Dashboard",
    description: "A fully responsive admin dashboard with analytics charts, user management, and sidebar navigation.",
    thumbnail_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    category: "Dashboard",
  },
  {
    name: "E-Commerce Store",
    description: "A complete e-commerce template with product listings, cart, checkout flow, and order tracking.",
    thumbnail_url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    category: "E-Commerce",
  },
  {
    name: "Portfolio Showcase",
    description: "A minimal and elegant personal portfolio for developers and designers to showcase their work.",
    thumbnail_url: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
    category: "Portfolio",
  },
  {
    name: "Blog Platform",
    description: "A feature-rich blog template with categories, tags, author profiles, and clean reading experience.",
    thumbnail_url: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80",
    category: "Blog",
  },
  {
    name: "Agency Website",
    description: "A bold agency website with animated sections, service listings, team showcase, and testimonials.",
    thumbnail_url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
    category: "Landing Page",
  },
  {
    name: "CRM System",
    description: "A customer relationship management template with lead tracking, contact management, and pipeline view.",
    thumbnail_url: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80",
    category: "Dashboard",
  },
  {
    name: "Restaurant Website",
    description: "A beautiful restaurant website with menu display, reservation system, gallery section, and location map.",
    thumbnail_url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    category: "Business",
  },
];

async function seed() {
  try {
    await createTables();
    const existing = await db("templates").select("id");
    if (existing.length > 0) {
      console.log("ℹ️  Templates already seeded. Skipping...");
      process.exit(0);
    }
    await db("templates").insert(templates);
    console.log("✅ Seeded " + templates.length + " templates successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
    process.exit(1);
  }
}

seed();
