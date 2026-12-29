import mongoose from 'mongoose';

const creatorSchema = new mongoose.Schema(
  {
    handle: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    niche: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    followersDisplay: { type: String, required: true },
    viralReachDisplay: { type: String, required: true },
    viralLabel: { type: String, default: 'Viral Reel' },
    growthDelta: { type: String, required: true },
    statusTag: { type: String, default: 'Growing' },
    quote: { type: String, required: true, trim: true },
    avatarColor: { type: String, default: '#6C3BFF' },
    initials: { type: String, required: true, maxlength: 2 },
    verified: { type: Boolean, default: true },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

creatorSchema.index({ featured: 1, order: 1 });

export const Creator = mongoose.models.Creator || mongoose.model('Creator', creatorSchema);
