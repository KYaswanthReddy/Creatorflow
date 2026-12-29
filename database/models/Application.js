import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    campaignId: { type: String, required: true, index: true },
    campaignTitle: { type: String, required: true, trim: true },
    brandName: { type: String, required: true, trim: true },
    creatorHandle: { type: String, required: true, trim: true },
    creatorName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    followersCount: { type: String, required: true, trim: true },
    pitch: { type: String, trim: true, maxlength: 1000, default: '' },
    status: {
      type: String,
      enum: ['submitted', 'shortlisted', 'accepted', 'rejected'],
      default: 'submitted',
    },
  },
  { timestamps: true }
);

applicationSchema.index({ campaignId: 1, createdAt: -1 });

export const Application =
  mongoose.models.Application || mongoose.model('Application', applicationSchema);
