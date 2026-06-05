const express = require("express");
const sequelize = require("./Database/connection");
const appRouter = require("./app.controller");
const { defineAssociations } = require("./Module/Post/post.services");

// Import models so Sequelize registers them before sync
require("./Database/user.model");
require("./Database/post.model");
require("./Database/comment.model");

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(express.json());

// ── Associations ──────────────────────────────────────────────────────────────
defineAssociations();

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/", appRouter);

// ── DB connect & sync ─────────────────────────────────────────────────────────
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("✅  Database synced successfully.");
    app.listen(PORT, () => {
      console.log(`🚀  Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌  Database connection failed:", err.message);
  });
