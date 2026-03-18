const router = require('express').Router();
const Post = require('../models/Post');
const redis = require('../middleware/cache');

router.get('/', async (req, res) => {
  try {
    const cacheKey = 'feed:public';
    const cached = await redis.get(cacheKey);
    if (cached) return res.json(JSON.parse(cached));

    const posts = await Post.find()
      .populate('author', 'username avatar')
      .populate('likes', 'username')
      .sort({ createdAt: -1 })
      .limit(20);

    await redis.setex(cacheKey, 60, JSON.stringify(posts));
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;