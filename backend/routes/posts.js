const router = require('express').Router();
const Post = require('../models/Post');
const notificationQueue = require('../events/notificationQueue');

// POST /api/posts - Create a new post
router.post('/', async (req, res) => {
  try {
    const post = await Post.create(req.body);
    await notificationQueue.add({
      type: 'NEW_POST',
      postId: post._id,
      authorId: post.author
    });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/posts/:id/like - Like a post
router.post('/:id/like', async (req, res) => {
  try {
    const { userId } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    // Prevent duplicate likes
    if (!post.likes.includes(userId)) {
      post.likes.push(userId);
      await post.save();
    }

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;