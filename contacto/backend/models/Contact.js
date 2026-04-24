import mongoose from 'mongoose';

const COLORS = [
  '#FA8112', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FECA57', '#FF9FF3', '#54A0FF', '#5F27CD', '#FF6348',
  '#2ED573', '#FFCE99', '#00B894', '#FDCB6E', '#E17055'
];

const contactSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    name: {
      type: String,
      required: [true, 'Contact name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: (v) => !v || /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/.test(v),
        message: 'Invalid phone number'
      }
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
      validate: {
        validator: (v) => !v || /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(v),
        message: 'Invalid email address'
      }
    },
    address: {
      street:  { type: String, trim: true, default: '' },
      city:    { type: String, trim: true, default: '' },
      state:   { type: String, trim: true, default: '' },
      country: { type: String, trim: true, default: '' },
      zipCode: { type: String, trim: true, default: '' }
    },
    avatar: { type: String, default: null },
    color: {
      type: String,
      default: () => COLORS[Math.floor(Math.random() * COLORS.length)],
      validate: {
        validator: (v) => /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(v),
        message: 'Invalid color'
      }
    },
    group: {
      type: String,
      enum: ['personal', 'work', 'family', 'friends', 'other'],
      default: 'personal'
    },
    tags: [{ type: String, trim: true, maxlength: 30 }],
    isFavorite: { type: Boolean, default: false },
    notes: { type: String, maxlength: [500, 'Notes too long'], default: '' },
    birthday: { type: Date, default: null },
    website: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: (v) => { if (!v) return true; try { new URL(v); return true; } catch { return false; } },
        message: 'Invalid URL'
      }
    },
    socialLinks: {
      linkedin:  { type: String, trim: true, default: '' },
      twitter:   { type: String, trim: true, default: '' },
      instagram: { type: String, trim: true, default: '' }
    }
  },
  { timestamps: true }
);

contactSchema.index({ name: 'text', email: 'text', phone: 'text' });
contactSchema.index({ user: 1, isFavorite: 1 });
contactSchema.index({ user: 1, group: 1 });

export default mongoose.model('Contact', contactSchema);