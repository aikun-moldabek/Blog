import express from 'express';
import Comment from '../models/Comment.js';
import { protect } from '../middleware/auth.js';

const router = express.Router({ mergeParams: true });

router.get('/:blogId/comments', async (req, res) => {
  const comments = await Comment.find({ blog: req.params.blogId })
    .populate('author', 'username')
    .sort({ createdAt: -1 });
  res.json(comments);
});

router.post('/:blogId/comments', protect, async (req, res) => {
  const comment = new Comment({
    text: req.body.text,
    author: req.user.id,
    blog: req.params.blogId
  });
  await comment.save();
  await comment.populate('author', 'username');
  res.status(201).json(comment);
});

export default router;