import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { contentAPI, campaignAPI } from '../services/api';
import { SkeletonCard } from '../components/common/LoadingSpinner';

const StatCard = ({ label, value, icon, color }) => (
  <div className="glass-card p-5">
    <div className="flex items-center justify-between mb-3">
      <span className="text-2xl">{icon}</span>
      <span className={`text-xs px-2 py-0.5 rounded-full ${color}`}>All time</span>
    </div>
    <p className="text-3xl font-bold text-white">{value ?? '—'}</p>
    <p className="text-sm text-gray-400 mt-1">{label}</p>
  </div>
);

const PLATFORM_COLORS = {
  LinkedIn: 'text-blue-400', Instagram: 'text-pink-400',
  Twitter: 'text-sky-400', Facebook: 'text-indigo-400', Blog: 'text-emerald-400',
};

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [campaignCount, setCampaignCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [{ data: s }, { data: c }] = await Promise.all([
          contentAPI.getStats(),
          campaignAPI.getHistory({ limit: 1 }),
        ]);
        setStats(s.data);
        setCampaignCount(c.data.pagination.total);
      } catch { /* ignore */ }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const quickActions = [
    { to: '/generate', label: 'New Content', icon: '✨', desc: 'Generate a single post or article' },
    { to: '/campaign', label: 'New Campaign', icon: '🚀', desc: 'Create a 7-day marketing campaign' },
    { to: '/history', label: 'View History', icon: '📋', desc: 'Browse all your generated content' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'},{' '}
          <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 👋
        </h1>
        <p className="text-gray-400 mt-1">Here's what's happening with your content today.</p>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Generated" value={stats?.total} icon="✨" color="bg-purple-500/20 text-purple-300" />
          <StatCard label="Saved Content" value={stats?.saved} icon="🔖" color="bg-blue-500/20 text-blue-300" />
          <StatCard label="Favorites" value={stats?.favorites} icon="⭐" color="bg-yellow-500/20 text-yellow-300" />
          <StatCard label="Campaigns" value={campaignCount} icon="🚀" color="bg-emerald-500/20 text-emerald-300" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
          {quickActions.map((a) => (
            <Link key={a.to} to={a.to} className="glass-card-hover p-4 flex items-start gap-4 block">
              <span className="text-2xl flex-shrink-0">{a.icon}</span>
              <div>
                <p className="text-white font-medium text-sm">{a.label}</p>
                <p className="text-gray-500 text-xs mt-0.5">{a.desc}</p>
              </div>
              <span className="text-gray-600 ml-auto">→</span>
            </Link>
          ))}
        </div>

        {/* Platform Breakdown */}
        <div className="lg:col-span-1">
          <h2 className="text-lg font-semibold text-white mb-4">By Platform</h2>
          <div className="glass-card p-5 space-y-3">
            {loading ? (
              Array(5).fill(0).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-3 w-20 bg-white/10 rounded shimmer-bg" />
                  <div className="flex-1 h-2 bg-white/10 rounded-full" />
                  <div className="h-3 w-6 bg-white/10 rounded shimmer-bg" />
                </div>
              ))
            ) : (
              ['LinkedIn', 'Instagram', 'Twitter', 'Facebook', 'Blog'].map((platform) => {
                const count = stats?.byPlatform?.[platform] || 0;
                const max = Math.max(...Object.values(stats?.byPlatform || {}), 1);
                return (
                  <div key={platform} className="flex items-center gap-3">
                    <span className={`text-xs font-medium w-20 ${PLATFORM_COLORS[platform]}`}>{platform}</span>
                    <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-700"
                        style={{ width: `${(count / max) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 w-5 text-right">{count}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-2">
            {loading ? (
              Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
            ) : stats?.recent?.length > 0 ? (
              stats.recent.map((item) => (
                <div key={item._id} className="glass-card p-3 flex items-center gap-3">
                  <div>
                    <p className="text-white text-xs font-medium truncate">{item.topic}</p>
                    <p className={`text-xs ${PLATFORM_COLORS[item.platform]}`}>{item.platform}</p>
                  </div>
                  <span className="text-xs text-gray-600 ml-auto flex-shrink-0">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <div className="glass-card p-6 text-center">
                <p className="text-gray-500 text-sm">No content generated yet.</p>
                <Link to="/generate" className="text-purple-400 text-sm hover:text-purple-300 mt-2 inline-block">
                  Create your first →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
