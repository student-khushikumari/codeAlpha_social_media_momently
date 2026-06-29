const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  createPost,
  getPosts,
  likePost,
  commentPost,
  deletePost,
  updatePost,
  getMyPosts,
} = require("../controllers/postController");

router.post("/", auth, upload.single("image"), createPost);

router.get("/", auth, getPosts);

router.get("/myposts", auth, getMyPosts);

router.put("/like/:id", auth, likePost);

router.put("/comment/:id", auth, commentPost);

router.put("/:id", auth, updatePost);

router.delete("/:id", auth, deletePost);
module.exports = router;