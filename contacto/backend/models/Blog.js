import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    title:   { type: String, required: true, trim: true, maxlength: 200 },
    slug:    { type: String, unique: true, lowercase: true },
    excerpt: { type: String, required: true, maxlength: 500 },
    content: { type: String, required: true },
    coverColor: { type: String, default: '#FA8112' },
    category: {
      type: String,
      enum: ['tips', 'productivity', 'updates', 'guides', 'news'],
      default: 'tips'
    },
    tags: [{ type: String, trim: true }],
    author: {
      name:   { type: String, default: 'Contacto Team' },
      initials: { type: String, default: 'CT' }
    },
    readTime:    { type: Number, default: 5 },
    isPublished: { type: Boolean, default: true },
    views:       { type: Number, default: 0 }
  },
  { timestamps: true }
);

blogSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }
  next();
});

export default mongoose.model('Blog', blogSchema);