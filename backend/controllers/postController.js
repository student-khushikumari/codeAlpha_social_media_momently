const User = require("../models/User");
const Post = require("../models/Post");
const Notification = require("../models/Notification");

// Create Post
exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({
      user: req.user.id,
      text: req.body.text,
      image: req.file ? `/uploads/${req.file.filename}` : ""
    });

    const newPost = await Post.findById(post._id).populate(
      "user",
      "username email avatar"
    );

    res.status(201).json(newPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Get All Posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "username email avatar")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Like / Unlike Post
// Like / Unlike Post
exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    const userId = req.user.id;

    const alreadyLiked = post.likes.some(
      (id) => id.toString() === userId
    );

    if (alreadyLiked) {
      // Unlike
      post.likes = post.likes.filter(
        (id) => id.toString() !== userId
      );
    } else {
      // Like
      post.likes.push(userId);

      // Create notification (don't notify yourself)
      if (post.user.toString() !== userId) {
        await Notification.create({
          recipient: post.user,
          sender: userId,
          type: "like",
          post: post._id,
        });
      }
    }

    await post.save();

    const updatedPost = await Post.findById(post._id).populate(
      "user",
      "username email avatar"
    );

    res.json(updatedPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// Comment Post
// Comment Post
exports.commentPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    post.comments.push({
      user: req.user.id,
      text: req.body.text,
    });

    await post.save();

    // Create notification (don't notify yourself)
    if (post.user.toString() !== req.user.id) {
      await Notification.create({
        recipient: post.user,
        sender: req.user.id,
        type: "comment",
        post: post._id,
      });
    }

    const updatedPost = await Post.findById(post._id)
      .populate("user", "username email avatar")
      .populate("comments.user", "username avatar");

    res.json(updatedPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message,
    });
  }
};


// Delete Post
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    if (post.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    await post.deleteOne();

    res.json({
      message: "Post deleted"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message
    });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (post.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    post.text = req.body.text || post.text;

    await post.save();

    res.json(post);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get Logged-in User Posts
exports.getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ user: req.user.id })
      .populate("user", "username avatar email")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

