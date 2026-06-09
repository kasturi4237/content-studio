const Content = require('../models/Content');
const User = require('../models/User');
const { generateContent } = require('../services/geminiService');

const generate = async (req, res) => {
  try {
    const { topic, targetAudience, tone, platform, language } = req.body;

    if (!topic || !platform) {
      return res.status(400).json({ success: false, message: 'Topic and platform are required' });
    }

    const { content, hashtags } = await generateContent({ topic, targetAudience, tone, platform, language });

    const savedContent = await Content.create({
      user: req.user._id,
      topic,
      targetAudience,
      tone,
      platform,
      language,
      generatedContent: content,
      hashtags,
    });

    await User.findByIdAndUpdate(req.user._id, { $inc: { contentCount: 1 } });

    res.status(201).json({ success: true, data: { content: savedContent } });
  } catch (error) {
    console.error('Content generation error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate content. Please try again.' });
  }
};

const getHistory = async (req, res) => {
  try {
    const { page = 1, limit = 10, platform, search, saved } = req.query;
    const skip = (page - 1) * limit;

    const filter = { user: req.user._id };
    if (platform) filter.platform = platform;
    if (saved === 'true') filter.isSaved = true;
    if (search) {
      filter.$or = [
        { topic: { $regex: search, $options: 'i' } },
        { generatedContent: { $regex: search, $options: 'i' } },
      ];
    }

    const [contents, total] = await Promise.all([
      Content.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Content.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        contents,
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

const getStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [total, saved, favorites, byPlatform, recent] = await Promise.all([
      Content.countDocuments({ user: userId }),
      Content.countDocuments({ user: userId, isSaved: true }),
      Content.countDocuments({ user: userId, isFavorite: true }),
      Content.aggregate([
        { $match: { user: userId } },
        { $group: { _id: '$platform', count: { $sum: 1 } } },
      ]),
      Content.find({ user: userId }).sort({ createdAt: -1 }).limit(5).select('topic platform createdAt'),
    ]);

    const platformMap = {};
    byPlatform.forEach((item) => { platformMap[item._id] = item.count; });

    res.json({
      success: true,
      data: { total, saved, favorites, byPlatform: platformMap, recent },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateContent = async (req, res) => {
  try {
    const { id } = req.params;
    const { isSaved, isFavorite } = req.body;

    const content = await Content.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { isSaved, isFavorite },
      { new: true }
    );

    if (!content) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    res.json({ success: true, data: { content } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteContent = async (req, res) => {
  try {
    const { id } = req.params;
    const content = await Content.findOneAndDelete({ _id: id, user: req.user._id });

    if (!content) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    await User.findByIdAndUpdate(req.user._id, { $inc: { contentCount: -1 } });
    res.json({ success: true, message: 'Content deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { generate, getHistory, getStats, updateContent, deleteContent };
