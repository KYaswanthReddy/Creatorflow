import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: true,
      enum: ['Creator', 'Business', 'Agency'],
    },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 24 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160 },
    query: { type: String, required: true, trim: true, maxlength: 2000 },
    source: { type: String, default: 'homepage_footer' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'closed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

leadSchema.index({ createdAt: -1, status: 1 });

export const Lead = mongoose.models.Lead || mongoose.model('Lead', leadSchema);
