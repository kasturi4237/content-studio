const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    campaignGoal: {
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
      default: 'Marketing',
    },
    generatedCampaign: {
      linkedinPosts: [String],
      instagramCaptions: [String],
      twitterPosts: [String],
      facebookPosts: [String],
      emailContent: {
        subject: String,
        body: String,
      },
      adCopy: {
        headline: String,
        body: String,
        cta: String,
      },
      strategy: String,
      hashtags: [String],
    },
    isSaved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

campaignSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Campaign', campaignSchema);
