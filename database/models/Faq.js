import mongoose from 'mongoose';

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, unique: true, trim: true },
    answer: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['General', 'Safety', 'Collaborations', 'Pricing', 'Brands'],
      default: 'General',
    },
    order: { type: Number, default: 0 },
    isPrimary: { type: Boolean, default: true },
  },
  { timestamps: true }
);

faqSchema.index({ order: 1 });

export const Faq = mongoose.models.Faq || mongoose.model('Faq', faqSchema);
