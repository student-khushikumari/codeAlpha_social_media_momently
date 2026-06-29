const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const uploadAvatar = require("../middleware/avatarUpload");

const {
  getProfile,
  updateProfile,
  followUser,
  getAllUsers,
  getUserProfile,
   searchUsers,
} = require("../controllers/userController");

// Logged-in user profile
router.get("/profile", auth, getProfile);

// Update profile
router.put(
  "/profile",
  auth,
  uploadAvatar.single("avatar"),
  updateProfile
);

router.get("/search", auth, searchUsers);

// Follow / Unfollow
router.put("/follow/:id", auth, followUser);

// Get all users
router.get("/all", auth, getAllUsers);

// Get another user's profile
router.get("/:id", auth, getUserProfile);

module.exports = router;