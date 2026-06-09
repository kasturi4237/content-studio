const Campaign = require('../models/Campaign');
const User = require('../models/User');
const { generateCampaign } = require('../services/geminiService');

const generate = async (req, res) => {
  try {
    const { productName, campaignGoal, targetAudience, tone } = req.body;

    if (!productName || !campaignGoal) {
      return res.status(400).json({ success: false, message: 'Product name and campaign goal are required' });
    }

    const campaignData = await generateCampaign({ productName, campaignGoal, targetAudience, tone });

    const campaign = await Campaign.create({
      user: req.user._id,
      productName,
      campaignGoal,
      targetAudience,
      tone,
      generatedCampaign: campaignData,
    });

    await User.findByIdAndUpdate(req.user._id, { $inc: { campaignCount: 1 } });

    res.status(201).json({ success: true, data: { campaign } });
  } catch (error) {
    console.error('Campaign generation error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate campaign. Please try again.' });
  }
};

const getHistory = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const [campaigns, total] = await Promise.all([
      Campaign.find({ user: req.user._id }).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Campaign.countDocuments({ user: req.user._id }),
    ]);

    res.json({
      success: true,
      data: {
        campaigns,
        pagination: {
          total,
          page: Number(page),
          pages: Math.ceil(total / limit),
          limit: Number(limit),
        },
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findOne({ _id: req.params.id, user: req.user._id });
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }
    res.json({ success: true, data: { campaign } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }
    await User.findByIdAndUpdate(req.user._id, { $inc: { campaignCount: -1 } });
    res.json({ success: true, message: 'Campaign deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { generate, getHistory, getCampaign, deleteCampaign };
