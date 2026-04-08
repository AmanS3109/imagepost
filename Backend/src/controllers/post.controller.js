const multer = require("multer");
const uploadFile = require("../services/storage.service");
const postModel = require("../models/post.model");

const upload = multer({ storage: multer.memoryStorage() });

// GET /api/posts (public)
async function getAllPosts(req, res) {
    try {
        const posts = await postModel
            .find()
            .populate("user", "username email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Posts fetched successfully",
            posts
        });
    } catch (error) {
        console.error("GetAllPosts error:", error);
        return res.status(500).json({ message: "Server error fetching posts" });
    }
}

// POST /api/posts (protected — requires auth)
async function createPost(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Image is required" });
        }

        // Upload image to ImageKit
        const result = await uploadFile(req.file.buffer);

        // Create post linked to the logged-in user
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption || "",
            user: req.user._id
        });

        // Populate user info before sending response
        await post.populate("user", "username email");

        return res.status(201).json({
            message: "Post created successfully",
            post
        });
    } catch (error) {
        console.error("CreatePost error:", error);
        return res.status(500).json({ message: "Server error creating post" });
    }
}

module.exports = { getAllPosts, createPost, upload };
