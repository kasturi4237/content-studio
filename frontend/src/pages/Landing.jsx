import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: '✨', title: 'AI Content Generation', desc: 'Generate platform-optimized content for LinkedIn, Instagram, Twitter, Facebook, and blogs in seconds.' },
  { icon: '🚀', title: 'Campaign Generator', desc: 'Create complete 7-day marketing campaigns with posts, email copy, ad copy, and strategy.' },
  { icon: '📊', title: 'Smart Dashboard', desc: 'Track all your generated content, view stats, and manage your content library effortlessly.' },
  { icon: '🌍', title: 'Multi-language', desc: 'Generate content in English, Hindi, Bengali, Tamil, Telugu and more languages.' },
  { icon: '🎨', title: 'Multiple Tones', desc: 'Switch between Professional, Casual, Marketing, Friendly, and Funny tones for any brand voice.' },
  { icon: '📄', title: 'Export & Share', desc: 'Copy to clipboard, export as PDF, save favorites, and manage your entire content history.' },
];

const platforms = [
  { name: 'LinkedIn', icon: '💼', color: 'from-blue-600 to-blue-800' },
  { name: 'Instagram', icon: '📸', color: 'from-pink-500 to-purple-600' },
  { name: 'Twitter/X', icon: '🐦', color: 'from-sky-500 to-sky-700' },
  { name: 'Facebook', icon: '📘', color: 'from-indigo-500 to-indigo-700' },
  { name: 'Blog', icon: '✍️', color: 'from-emerald-500 to-emerald-700' },
];

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0a0a0f]/80 border-b border-white/8">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-sm font-bold">AI</div>
            <span className="font-bold text-white">ContentAI Studio</span>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <Link to="/dashboard" className="gradient-btn px-4 py-2 rounded-xl text-sm">Dashboard →</Link>
            ) : (
              <>
                <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors px-3 py-2">Sign In</Link>
                <Link to="/register" className="gradient-btn px-4 py-2 rounded-xl text-sm">Get Started Free</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 text-sm text-purple-300 mb-6">
            <span>✨</span> Powered by Google Gemini AI
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Create{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
              AI-Powered
            </span>
            <br />Content in Seconds
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Generate high-quality social media posts, captions, blog articles, and full marketing campaigns — all optimized for each platform with one click.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="gradient-btn px-8 py-3.5 rounded-2xl text-base w-full sm:w-auto">
              Start Creating for Free →
            </Link>
            <Link to="/login" className="glass-card px-8 py-3.5 rounded-2xl text-base text-gray-300 hover:text-white hover:border-white/20 transition-all w-full sm:w-auto text-center">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-sm text-gray-500 mb-6 uppercase tracking-widest">Generate for any platform</p>
          <div className="flex flex-wrap justify-center gap-3">
            {platforms.map((p) => (
              <div key={p.name} className={`flex items-center gap-2 bg-gradient-to-r ${p.color} bg-opacity-20 border border-white/10 px-4 py-2.5 rounded-xl text-sm font-medium text-white`}>
                <span>{p.icon}</span> {p.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Everything you need to create</h2>
            <p className="text-gray-400 max-w-xl mx-auto">A complete AI content suite for marketers, creators, and businesses.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="glass-card p-6 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-0.5">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center glass-card p-12">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to create better content?</h2>
          <p className="text-gray-400 mb-8">Join thousands of creators using AI to power their content strategy.</p>
          <Link to="/register" className="gradient-btn inline-block px-10 py-4 rounded-2xl text-base">
            Get Started — It's Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 py-8 px-4 text-center text-gray-500 text-sm">
        <p>© 2024 ContentAI Studio. Built with Google Gemini AI for the GenAI Hackathon.</p>
      </footer>
    </div>
  );
}
