const express = require("express");
const router = express.Router();

const userController = require("./Module/User/user.controller");
const postController = require("./Module/Post/post.controller");
const commentController = require("./Module/Comment/comment.controller");

// ── User Routes ───────────────────────────────────────────────────────────────
router.post("/users/signup", userController.signup);         // Create user
router.put("/users/:id", userController.upsert);             // Create or update by PK
router.get("/users/by-email", userController.getByEmail);    // Find by email
router.get("/user/:id", userController.getById);             // Get by PK (no role)

// ── Post Routes ───────────────────────────────────────────────────────────────
router.post("/posts", postController.addPost);                       // Create post
router.delete("/posts/:postId", postController.removePost);          // Delete post (owner only)
router.get("/posts/details", postController.postsDetails);           // Posts + user + comments
router.get("/posts/comment-count", postController.commentCount);     // Posts + comment count

// ── Comment Routes ────────────────────────────────────────────────────────────
router.post("/comments/find-or-create", commentController.findOrCreate); // findOrCreate (must be before /:id)
router.get("/comments/search", commentController.search);                // Search by word
router.get("/comments/newest/:postId", commentController.newest);        // 3 newest comments
router.get("/comments/details/:id", commentController.details);          // Comment with user & post
router.post("/comments", commentController.bulkCreate);                  // Bulk create
router.patch("/comments/:commentId", commentController.update);          // Update (owner only)

module.exports = router;
