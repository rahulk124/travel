const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Query = require('../models/Query');

// POST submit a query
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('subject').notEmpty().withMessage('Subject is required'),
    body('message').isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    try {
      const query = new Query(req.body);
      await query.save();
      res.status(201).json({
        success: true,
        message: 'Query submitted successfully! We will get back to you within 24 hours.',
        data: { id: query._id },
      });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  }
);

// GET all queries (admin)
router.get('/', async (req, res) => {
  try {
    const queries = await Query.find().sort({ createdAt: -1 });
    res.json({ success: true, data: queries });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH update query status
router.patch('/:id/status', async (req, res) => {
  try {
    const query = await Query.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({ success: true, data: query });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
