import { useState, useEffect, useCallback } from 'react';
import { contentAPI } from '../services/api';
import ContentCard from '../components/content/ContentCard';
import { SkeletonCard } from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const PLATFORMS = ['All', 'LinkedIn', 'Instagram', 'Twitter', 'Facebook', 'Blog'];

export default function History() {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({ platform: '', search: '', saved: false });
  const [search, setSearch] = useState('');

  const load = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 9, ...(filters.platform && { platform: filters.platform }), ...(filters.search && { search: filters.search }), ...(filters.saved && { saved: 'true' }) };
      const { data } = await contentAPI.getHistory(params);
      setContents(data.data.contents);
      setPagination(data.data.pagination);
    } catch {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { load(1); }, [load]);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters((f) => ({ ...f, search }));
  };

  const handleUpdate = (updated) => {
    setContents((prev) => prev.map((c) => (c._id === updated._id ? updated : c)));
  };

  const handleDelete = (id) => {
    setContents((prev) => prev.filter((c) => c._id !== id));
    setPagination((p) => ({ ...p, total: p.total - 1 }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Content History</h1>
          <p className="text-gray-400 text-sm mt-1">{pagination.total} total pieces of content</p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 space-y-4">
        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            type="text"
            className="input-field flex-1"
            placeholder="Search topics or content..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="gradient-btn px-5 py-2.5 rounded-xl text-sm">Search</button>
          {filters.search && (
            <button type="button" onClick={() => { setSearch(''); setFilters((f) => ({ ...f, search: '' })); }}
              className="px-3 py-2 glass-card text-sm text-gray-400 hover:text-white transition-colors">✕</button>
          )}
        </form>

        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex flex-wrap gap-1.5">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                onClick={() => setFilters((f) => ({ ...f, platform: p === 'All' ? '' : p }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  (p === 'All' && !filters.platform) || filters.platform === p
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            onClick={() => setFilters((f) => ({ ...f, saved: !f.saved }))}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ml-auto ${
              filters.saved ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
            }`}
          >
            🔖 Saved Only
          </button>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {Array(9).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : contents.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {contents.map((c) => (
              <ContentCard key={c._id} content={c} onUpdate={handleUpdate} onDelete={handleDelete} />
            ))}
          </div>

          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                disabled={pagination.page === 1}
                onClick={() => load(pagination.page - 1)}
                className="px-4 py-2 glass-card text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                ← Prev
              </button>
              <span className="text-sm text-gray-400">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                disabled={pagination.page === pagination.pages}
                onClick={() => load(pagination.page + 1)}
                className="px-4 py-2 glass-card text-sm text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Next →
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="glass-card p-16 flex flex-col items-center gap-4 text-center">
          <div className="text-5xl">📋</div>
          <div>
            <p className="text-white font-medium">No content found</p>
            <p className="text-gray-400 text-sm mt-1">
              {filters.search || filters.platform || filters.saved
                ? 'Try adjusting your filters'
                : 'Generate your first piece of content to see it here'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
