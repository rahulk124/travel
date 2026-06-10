const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    excerpt: {
      type: String,
      required: [true, 'Excerpt is required'],
      maxlength: [400, 'Excerpt cannot exceed 400 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    coverImage: {
      type: String,
      default: '',
    },
    photos: [
      {
        url: String,
        caption: String,
      },
    ],
    videoUrl: {
      type: String,
      default: '',
    },
    location: {
      name: { type: String, required: true },
      country: { type: String, required: true },
      lat: { type: Number },
      lng: { type: Number },
    },
    mapRoute: [
      {
        name: String,
        lat: Number,
        lng: Number,
        order: Number,
      },
    ],
    tags: [String],
    author: {
      type: String,
      default: 'Travel Blogger',
    },
    readTime: {
      type: Number,
      default: 5,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Auto-generate slug from title
blogSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug =
      this.title
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, '')
        .replace(/\s+/g, '-')
        .substring(0, 80) +
      '-' +
      Date.now();
  }
  next();
});

module.exports = mongoose.model('Blog', blogSchema);
