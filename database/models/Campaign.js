import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    brandName: { type: String, required: true, trim: true },
    brandInitials: { type: String, required: true, trim: true, maxlength: 3 },
    accentColor: { type: String, default: '#6C3BFF' },
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Fashion', 'Beauty', 'Tech', 'Food', 'Fitness', 'Travel', 'Lifestyle'],
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['Paid', 'Barter'],
      index: true,
    },
    payoutDisplay: { type: String, required: true, trim: true },
    payoutAmount: { type: Number, default: 0 },
    minFollowers: { type: String, default: '5K+' },
    deliverables: [{ type: String, trim: true }],
    location: { type: String, default: 'Pan India' },
    deadline: { type: String, default: 'Open' },
    applicantsCount: { type: Number, default: 0 },
    spotsLeft: { type: Number, default: 10 },
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

campaignSchema.index({ active: 1, featured: -1, createdAt: -1 });

export const Campaign = mongoose.models.Campaign || mongoose.model('Campaign', campaignSchema);
