const express = require("express");
const router = express.Router();
const postController = require("../controllers/post.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// GET /api/posts (public — anyone can view posts)
router.get("/", postController.getAllPosts);

// POST /api/posts (protected — only logged-in users can create posts)
router.post("/", authMiddleware, postController.upload.single("image"), postController.createPost);

module.exports = router;
