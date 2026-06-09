import { useState } from 'react';
import { campaignAPI } from '../services/api';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { exportToPDF } from '../hooks/useExport';

const TONES = ['Marketing', 'Professional', 'Casual', 'Friendly', 'Funny'];

const GOAL_PRESETS = [
  'Acquire new customers',
  'Increase brand awareness',
  'Drive app downloads',
  'Boost sales & conversions',
  'Launch a new product',
  'Re-engage existing customers',
];

const CampaignSection = ({ title, icon, items, onCopy }) => (
  <div className="glass-card p-5 space-y-3">
    <div className="flex items-center gap-2">
      <span className="text-lg">{icon}</span>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
    </div>
    {Array.isArray(items) ? (
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="bg-white/5 rounded-xl p-3 group relative">
            <p className="text-xs text-gray-500 mb-1">Day {i + 1}</p>
            <p className="text-sm text-gray-300 leading-relaxed">{item}</p>
            <button
              onClick={() => onCopy(item)}
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-xs text-purple-400 hover:text-purple-300 transition-all bg-white/5 px-2 py-0.5 rounded"
            >
              Copy
            </button>
          </div>
        ))}
      </div>
    ) : (
      <div className="bg-white/5 rounded-xl p-3">
        <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{items}</p>
        <button onClick={() => onCopy(items)} className="text-xs text-purple-400 hover:text-purple-300 mt-2 transition-colors">
          Copy
        </button>
      </div>
    )}
  </div>
);

export default function CampaignGenerator() {
  const [form, setForm] = useState({
    productName: '',
    campaignGoal: '',
    targetAudience: '',
    tone: 'Marketing',
  });
  const [loading, setLoading] = useState(false);
  const [campaign, setCampaign] = useState(null);
  const [activeTab, setActiveTab] = useState('social');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.productName.trim() || !form.campaignGoal.trim()) {
      return toast.error('Product name and campaign goal are required');
    }
    setLoading(true);
    setCampaign(null);
    try {
      const { data } = await campaignAPI.generate(form);
      setCampaign(data.data.campaign);
      toast.success('Campaign generated successfully! 🚀');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Campaign generation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied!');
  };

  const handleExportCampaignPDF = () => {
    if (!campaign) return;
    const c = campaign.generatedCampaign;
    const full = [
      `CAMPAIGN: ${campaign.productName}`,
      `GOAL: ${campaign.campaignGoal}`,
      '',
      '=== STRATEGY ===',
      c.strategy,
      '',
      '=== LINKEDIN POSTS ===',
      ...(c.linkedinPosts || []).map((p, i) => `Day ${i + 1}: ${p}`),
      '',
      '=== INSTAGRAM CAPTIONS ===',
      ...(c.instagramCaptions || []).map((p, i) => `Day ${i + 1}: ${p}`),
      '',
      '=== TWITTER POSTS ===',
      ...(c.twitterPosts || []).map((p, i) => `Day ${i + 1}: ${p}`),
      '',
      '=== EMAIL ===',
      `Subject: ${c.emailContent?.subject}`,
      c.emailContent?.body,
      '',
      '=== AD COPY ===',
      `Headline: ${c.adCopy?.headline}`,
      c.adCopy?.body,
      `CTA: ${c.adCopy?.cta}`,
      '',
      '=== HASHTAGS ===',
      (c.hashtags || []).join(' '),
    ].join('\n');
    exportToPDF(full, campaign.productName, 'Campaign');
    toast.success('Campaign exported as PDF!');
  };

  const tabs = [
    { id: 'social', label: 'Social Media', icon: '📱' },
    { id: 'email', label: 'Email & Ads', icon: '📧' },
    { id: 'strategy', label: 'Strategy', icon: '🎯' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Campaign Generator</h1>
        <p className="text-gray-400 mt-1">Generate a complete 7-day marketing campaign with one prompt</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 glass-card p-6 space-y-5 h-fit">
          <h2 className="text-base font-semibold text-white">Campaign Details</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Product / Service Name *</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. 'Flowwise — AI CRM Tool'"
                value={form.productName}
                onChange={(e) => setForm({ ...form, productName: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Campaign Goal *</label>
              <select
                className="select-field mb-2"
                value={form.campaignGoal}
                onChange={(e) => setForm({ ...form, campaignGoal: e.target.value })}
              >
                <option value="">Select a goal...</option>
                {GOAL_PRESETS.map((g) => <option key={g} value={g}>{g}</option>)}
                <option value="custom">Custom goal...</option>
              </select>
              {form.campaignGoal === 'custom' && (
                <input
                  type="text"
                  className="input-field"
                  placeholder="Describe your campaign goal"
                  onChange={(e) => setForm({ ...form, campaignGoal: e.target.value })}
                />
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Target Audience</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. 'SMBs, tech-savvy founders'"
                value={form.targetAudience}
                onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Campaign Tone</label>
              <select
                className="select-field"
                value={form.tone}
                onChange={(e) => setForm({ ...form, tone: e.target.value })}
              >
                {TONES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="gradient-btn w-full py-3 rounded-xl flex items-center justify-center gap-2"
            >
              {loading ? <><LoadingSpinner size="sm" /> Generating Campaign...</> : '🚀 Generate Campaign'}
            </button>
          </form>

          <div className="pt-4 border-t border-white/8">
            <p className="text-xs text-gray-500 text-center">Generates 7-day posts for 4 platforms + email + ad copy + strategy</p>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {loading && (
            <div className="glass-card p-12 flex flex-col items-center gap-5 text-center">
              <LoadingSpinner size="lg" />
              <div>
                <p className="text-white font-medium">Building your campaign...</p>
                <p className="text-gray-400 text-sm mt-1">Gemini AI is creating 35+ pieces of content for you</p>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 w-full max-w-xs">
                {['7 LinkedIn posts', '7 Instagram captions', '7 Tweets', 'Email copy', 'Ad copy', 'Strategy'].map((step) => (
                  <div key={step} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                    {step}
                  </div>
                ))}
              </div>
            </div>
          )}

          {campaign && !loading && (
            <div className="space-y-4 animate-slide-up">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-white">{campaign.productName}</h2>
                  <p className="text-xs text-gray-400">{campaign.campaignGoal}</p>
                </div>
                <button onClick={handleExportCampaignPDF} className="flex items-center gap-1.5 text-xs glass-card px-3 py-2 hover:border-white/20 transition-all text-gray-300">
                  📄 Export PDF
                </button>
              </div>

              <div className="flex gap-1 glass-card p-1">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all ${
                      activeTab === t.id ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {t.icon} {t.label}
                  </button>
                ))}
              </div>

              {activeTab === 'social' && (
                <div className="space-y-4">
                  <CampaignSection title="LinkedIn Posts" icon="💼" items={campaign.generatedCampaign.linkedinPosts} onCopy={handleCopy} />
                  <CampaignSection title="Instagram Captions" icon="📸" items={campaign.generatedCampaign.instagramCaptions} onCopy={handleCopy} />
                  <CampaignSection title="Twitter Posts" icon="🐦" items={campaign.generatedCampaign.twitterPosts} onCopy={handleCopy} />
                  {campaign.generatedCampaign.hashtags?.length > 0 && (
                    <div className="glass-card p-4">
                      <p className="text-xs font-semibold text-gray-400 mb-2">Campaign Hashtags</p>
                      <div className="flex flex-wrap gap-2">
                        {campaign.generatedCampaign.hashtags.map((tag, i) => (
                          <span key={i} className="text-xs text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">{tag}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'email' && (
                <div className="space-y-4">
                  <div className="glass-card p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <span>📧</span>
                      <h3 className="text-sm font-semibold text-white">Email Campaign</h3>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-xs text-gray-500 mb-1">Subject Line</p>
                      <p className="text-sm text-white font-medium">{campaign.generatedCampaign.emailContent?.subject}</p>
                      <button onClick={() => handleCopy(campaign.generatedCampaign.emailContent?.subject)} className="text-xs text-purple-400 mt-1 hover:text-purple-300">Copy subject</button>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-xs text-gray-500 mb-1">Email Body</p>
                      <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">{campaign.generatedCampaign.emailContent?.body}</p>
                      <button onClick={() => handleCopy(campaign.generatedCampaign.emailContent?.body)} className="text-xs text-purple-400 mt-2 hover:text-purple-300">Copy body</button>
                    </div>
                  </div>

                  <div className="glass-card p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <span>📣</span>
                      <h3 className="text-sm font-semibold text-white">Ad Copy</h3>
                    </div>
                    {[
                      { label: 'Headline', value: campaign.generatedCampaign.adCopy?.headline },
                      { label: 'Body Copy', value: campaign.generatedCampaign.adCopy?.body },
                      { label: 'Call to Action', value: campaign.generatedCampaign.adCopy?.cta },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-white/5 rounded-xl p-3">
                        <p className="text-xs text-gray-500 mb-1">{label}</p>
                        <p className="text-sm text-gray-300">{value}</p>
                        <button onClick={() => handleCopy(value)} className="text-xs text-purple-400 mt-1 hover:text-purple-300">Copy</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'strategy' && (
                <div className="glass-card p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span>🎯</span>
                    <h3 className="text-sm font-semibold text-white">Campaign Strategy</h3>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{campaign.generatedCampaign.strategy}</p>
                  <button onClick={() => handleCopy(campaign.generatedCampaign.strategy)} className="text-xs text-purple-400 mt-4 hover:text-purple-300 transition-colors">
                    Copy strategy
                  </button>
                </div>
              )}
            </div>
          )}

          {!loading && !campaign && (
            <div className="glass-card p-12 flex flex-col items-center gap-4 text-center">
              <div className="text-5xl">🚀</div>
              <div>
                <p className="text-white font-medium">Campaign Generator</p>
                <p className="text-gray-400 text-sm mt-1">Fill in the form to generate a complete 7-day marketing campaign</p>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-2 w-full max-w-sm">
                {['7 LinkedIn', '7 Instagram', '7 Tweets', 'Email copy', 'Ad copy', 'Strategy'].map((item) => (
                  <div key={item} className="bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-gray-400 text-center">{item}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
