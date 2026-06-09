const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const getModel = () => genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

const generateContent = async ({ topic, targetAudience, tone, platform, language }) => {
  const model = getModel();

  const audienceNote = targetAudience ? `Target audience: ${targetAudience}.` : '';
  const langNote = language !== 'English' ? `Write the content in ${language}.` : '';

  const platformGuides = {
    LinkedIn: 'a professional LinkedIn post (150-300 words) with insights, a hook opening, key points, and a call-to-action',
    Instagram: 'an engaging Instagram caption (50-150 words) with emojis, storytelling, and a strong CTA',
    Twitter: 'a punchy Twitter/X post (max 280 characters) that is engaging and shareable',
    Facebook: 'a friendly Facebook post (100-200 words) that encourages comments and shares',
    Blog: 'a detailed blog article outline with introduction, 5 key sections with brief content, and conclusion (400-600 words)',
  };

  const prompt = `You are an expert social media content creator and copywriter.

Create ${platformGuides[platform]} about: "${topic}"
${audienceNote}
Tone: ${tone}
${langNote}

After the main content, provide 8-10 relevant hashtags on a new line starting with "HASHTAGS:".

Format your response cleanly without markdown headers or asterisks. Write naturally and engagingly.`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  const parts = text.split(/HASHTAGS:/i);
  const mainContent = parts[0].trim();
  const hashtagsRaw = parts[1] ? parts[1].trim() : '';
  const hashtags = hashtagsRaw
    .split(/[\s,]+/)
    .filter((h) => h.startsWith('#'))
    .slice(0, 10);

  return { content: mainContent, hashtags };
};

const generateCampaign = async ({ productName, campaignGoal, targetAudience, tone }) => {
  const model = getModel();

  const audienceNote = targetAudience ? `Target audience: ${targetAudience}.` : '';

  const prompt = `You are an expert digital marketing strategist and content creator.

Create a complete 7-day marketing campaign for:
Product/Service: "${productName}"
Campaign Goal: "${campaignGoal}"
${audienceNote}
Tone: ${tone}

Generate the following in a structured JSON format:
{
  "linkedinPosts": ["post1", "post2", "post3", "post4", "post5", "post6", "post7"],
  "instagramCaptions": ["caption1", "caption2", "caption3", "caption4", "caption5", "caption6", "caption7"],
  "twitterPosts": ["tweet1", "tweet2", "tweet3", "tweet4", "tweet5", "tweet6", "tweet7"],
  "facebookPosts": ["post1", "post2", "post3", "post4", "post5", "post6", "post7"],
  "emailContent": {
    "subject": "compelling email subject line",
    "body": "full email body with greeting, value proposition, benefits, CTA, and sign-off"
  },
  "adCopy": {
    "headline": "attention-grabbing ad headline",
    "body": "persuasive ad body copy in 2-3 sentences",
    "cta": "strong call-to-action button text"
  },
  "strategy": "A 3-4 paragraph overview of the campaign strategy, key messaging pillars, posting schedule recommendations, and success metrics to track",
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5", "#hashtag6", "#hashtag7", "#hashtag8", "#hashtag9", "#hashtag10"]
}

IMPORTANT: Return ONLY valid JSON, no markdown code blocks or extra text.`;

  const result = await model.generateContent(prompt);
  let text = result.response.text().trim();

  text = text.replace(/^```json\n?/, '').replace(/^```\n?/, '').replace(/\n?```$/, '');

  const campaign = JSON.parse(text);
  return campaign;
};

module.exports = { generateContent, generateCampaign };
