const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Blog = require('../models/Blog');
const upload = require('../middleware/upload');

// GET all blogs (with pagination & filters)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 9, tag, featured, search } = req.query;
    const filter = {};

    if (tag) filter.tags = { $in: [tag] };
    if (featured === 'true') filter.featured = true;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { 'location.name': { $regex: search, $options: 'i' } },
        { 'location.country': { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    const total = await Blog.countDocuments(filter);
    const blogs = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('-content -mapRoute');

    res.json({
      success: true,
      data: blogs,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET featured blogs
router.get('/featured', async (req, res) => {
  try {
    const blogs = await Blog.find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(3)
      .select('title slug excerpt coverImage location tags createdAt');
    res.json({ success: true, data: blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single blog by slug
router.get('/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create blog
router.post(
  '/',
  upload.fields([
    { name: 'coverImage', maxCount: 1 },
    { name: 'photos', maxCount: 10 },
  ]),
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('excerpt').notEmpty().withMessage('Excerpt is required'),
    body('content').notEmpty().withMessage('Content is required'),
    body('location.name').notEmpty().withMessage('Location name is required'),
    body('location.country').notEmpty().withMessage('Country is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    try {
      const data = { ...req.body };

      if (req.files?.coverImage) {
        data.coverImage = `/uploads/${req.files.coverImage[0].filename}`;
      }
      if (req.files?.photos) {
        data.photos = req.files.photos.map((f) => ({
          url: `/uploads/${f.filename}`,
          caption: '',
        }));
      }

      if (typeof data.location === 'string') data.location = JSON.parse(data.location);
      if (typeof data.mapRoute === 'string') data.mapRoute = JSON.parse(data.mapRoute);
      if (typeof data.tags === 'string') data.tags = JSON.parse(data.tags);

      const blog = new Blog(data);
      await blog.save();
      res.status(201).json({ success: true, data: blog });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  }
);

// PUT update blog
router.put('/:id', upload.fields([{ name: 'coverImage', maxCount: 1 }, { name: 'photos', maxCount: 10 }]), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.files?.coverImage) data.coverImage = `/uploads/${req.files.coverImage[0].filename}`;
    if (typeof data.location === 'string') data.location = JSON.parse(data.location);
    if (typeof data.mapRoute === 'string') data.mapRoute = JSON.parse(data.mapRoute);
    if (typeof data.tags === 'string') data.tags = JSON.parse(data.tags);

    const blog = await Blog.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE blog
router.delete('/:id', async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, message: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
