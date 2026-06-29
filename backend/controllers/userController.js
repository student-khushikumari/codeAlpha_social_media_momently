const User = require("../models/User");
const Post = require("../models/Post");
const Notification = require("../models/Notification");

// Get logged-in user's profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// Update logged-in user's profile
exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (req.body.username) {
      user.username = req.body.username;
    }

    if (req.file) {
      user.avatar = `/uploads/avatars/${req.file.filename}`;
    }

    await user.save();

    res.json(user);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
// Follow / Unfollow User
exports.followUser = async (req, res) => {
  try {
    // Follow
currentUser.following.push(targetUser._id);
targetUser.followers.push(currentUser._id);

await currentUser.save();
await targetUser.save();

// Create follow notification
await Notification.create({
  recipient: targetUser._id,
  sender: currentUser._id,
  type: "follow",
});

// Create notification
await Notification.create({
  recipient: targetUser._id,
  sender: currentUser._id,
  type: "follow"
});

res.json({
  message: "User followed successfully"
});

    // Follow
    currentUser.following.push(targetUser._id);
    targetUser.followers.push(currentUser._id);

    await currentUser.save();
    await targetUser.save();

    res.json({
      message: "User followed successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ username: 1 });

    res.json(users);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// Get user by ID

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const posts = await Post.find({
      user: req.params.id
    })
      .populate("user", "username avatar")
      .sort({ createdAt: -1 });

    res.json({
      user,
      posts
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};


// Search Users
exports.searchUsers = async (req, res) => {
  try {
    const keyword = req.query.search;

    if (!keyword) {
      return res.json([]);
    }

    const users = await User.find({
      username: {
        $regex: keyword,
        $options: "i",
      },
    }).select("username email avatar");

    res.json(users);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};