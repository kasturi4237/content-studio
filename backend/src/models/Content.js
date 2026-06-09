const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    topic: {
      type: String,
      required: true,
      trim: true,
    },
    targetAudience: {
      type: String,
      trim: true,
    },
    tone: {
      type: String,
      enum: ['Professional', 'Casual', 'Marketing', 'Friendly', 'Funny'],
      default: 'Professional',
    },
    platform: {
      type: String,
      enum: ['LinkedIn', 'Instagram', 'Twitter', 'Facebook', 'Blog'],
      required: true,
    },
    language: {
      type: String,
      default: 'English',
    },
    generatedContent: {
      type: String,
      required: true,
    },
    hashtags: [String],
    isSaved: {
      type: Boolean,
      default: false,
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

contentSchema.index({ user: 1, createdAt: -1 });
contentSchema.index({ user: 1, platform: 1 });
contentSchema.index({ user: 1, isSaved: 1 });

module.exports = mongoose.model('Content', contentSchema);
