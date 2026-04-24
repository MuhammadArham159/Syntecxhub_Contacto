import Blog from '../models/Blog.js';

export async function getBlogs(req, res, next) {
  try {
    const { category, page = 1, limit = 9 } = req.query;
    const query = { isPublished: true };
    if (category && category !== 'all') query.category = category;

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Blog.countDocuments(query);
    const blogs = await Blog.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .select('-content -__v');

    res.json({ success: true, blogs, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
  } catch (err) { next(err); }
}

export async function getBlog(req, res, next) {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug, isPublished: true },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!blog) return res.status(404).json({ success: false, message: 'Post not found.' });
    res.json({ success: true, blog });
  } catch (err) { next(err); }
}