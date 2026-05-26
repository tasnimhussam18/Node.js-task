const { Router } = require("express");
const postsController = require("../controllers/postsController");
const authenticate = require("../middlewares/auth");
const createPostSchema = require("../middlewares/validation/createPostSchema");
const updatePostSchema = require("../middlewares/validation/updatePostSchema");

const router = Router();

// all routes protected — authenticate runs first
router.post("/", authenticate, createPostSchema, postsController.createPost);
router.get("/", authenticate, postsController.getAllPosts);
router.get("/:id", authenticate, postsController.getPostById);
router.patch("/:id", authenticate, updatePostSchema, postsController.updatePostById);
router.delete("/:id", authenticate, postsController.deletePostById);

module.exports = router;
