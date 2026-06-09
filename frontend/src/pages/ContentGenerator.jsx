import { useState } from 'react';
import { contentAPI } from '../services/api';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ContentCard from '../components/content/ContentCard';

const PLATFORMS = ['LinkedIn', 'Instagram', 'Twitter', 'Facebook', 'Blog'];
const TONES = ['Professional', 'Casual', 'Marketing', 'Friendly', 'Funny'];
const LANGUAGES = ['English', 'Hindi', 'Bengali', 'Tamil', 'Telugu', 'Spanish', 'French', 'German'];

const PLATFORM_ICONS = {
  LinkedIn: '💼', Instagram: '📸', Twitter: '🐦', Facebook: '📘', Blog: '✍️',
};

export default function ContentGenerator() {
  const [form, setForm] = useState({
    topic: '',
    targetAudience: '',
    tone: 'Professional',
    platform: 'LinkedIn',
    language: 'English',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.topic.trim()) return toast.error('Please enter a topic');
    setLoading(true);
    setResult(null);
    try {
      const { data } = await contentAPI.generate(form);
      setResult(data.data.content);
      toast.success('Content generated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Content Generator</h1>
        <p className="text-gray-400 mt-1">Generate AI-powered content optimized for your target platform</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 glass-card p-6 space-y-5 h-fit">
          <h2 className="text-base font-semibold text-white">Content Settings</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Topic / Product *</label>
              <textarea
                className="input-field resize-none"
                rows={3}
                placeholder="e.g. 'AI-powered project management tool for startups'"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Target Audience</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. 'startup founders, age 25-40'"
                value={form.targetAudience}
                onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Platform *</label>
              <div className="grid grid-cols-2 gap-2">
                {PLATFORMS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setForm({ ...form, platform: p })}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                      form.platform === p
                        ? 'bg-purple-600 text-white border border-purple-500'
                        : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {PLATFORM_ICONS[p]} {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Tone</label>
              <select
                className="select-field"
                value={form.tone}
                onChange={(e) => setForm({ ...form, tone: e.target.value })}
              >
                {TONES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Language</label>
              <select
                className="select-field"
                value={form.language}
                onChange={(e) => setForm({ ...form, language: e.target.value })}
              >
                {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="gradient-btn w-full py-3 rounded-xl flex items-center justify-center gap-2"
            >
              {loading ? (
                <><LoadingSpinner size="sm" /> Generating...</>
              ) : (
                <>✨ Generate Content</>
              )}
            </button>
          </form>
        </div>

        {/* Result */}
        <div className="lg:col-span-3">
          {loading && (
            <div className="glass-card p-12 flex flex-col items-center gap-4">
              <LoadingSpinner size="lg" />
              <div className="text-center">
                <p className="text-white font-medium">Generating your content...</p>
                <p className="text-gray-400 text-sm mt-1">Gemini AI is crafting the perfect {form.platform} content</p>
              </div>
              <div className="w-full max-w-xs space-y-2 mt-4">
                {['Analyzing topic', 'Crafting content', 'Adding hashtags', 'Finalizing'].map((step, i) => (
                  <div key={step} className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
                    {step}
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && result && (
            <div className="animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-white">Generated Content</h2>
                <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full border border-green-500/20">
                  ✓ Saved to history
                </span>
              </div>
              <ContentCard content={result} />
            </div>
          )}

          {!loading && !result && (
            <div className="glass-card p-12 flex flex-col items-center gap-4 text-center">
              <div className="text-5xl">✨</div>
              <div>
                <p className="text-white font-medium">Ready to generate</p>
                <p className="text-gray-400 text-sm mt-1">Fill in the form and click Generate to create your content</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {['LinkedIn Post', 'Instagram Caption', 'Twitter Thread', 'Blog Article'].map((t) => (
                  <span key={t} className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-400">{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
