import { useState } from 'react';
import toast from 'react-hot-toast';
import { contentAPI } from '../../services/api';
import { exportToPDF } from '../../hooks/useExport';

const PLATFORM_COLORS = {
  LinkedIn: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  Instagram: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
  Twitter: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
  Facebook: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  Blog: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
};

const PLATFORM_ICONS = {
  LinkedIn: '💼', Instagram: '📸', Twitter: '🐦', Facebook: '📘', Blog: '✍️',
};

export default function ContentCard({ content, onUpdate, onDelete }) {
  const [saving, setSaving] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content.generatedContent);
    toast.success('Copied to clipboard!');
  };

  const handleToggleSave = async () => {
    setSaving(true);
    try {
      const { data } = await contentAPI.update(content._id, { isSaved: !content.isSaved, isFavorite: content.isFavorite });
      onUpdate?.(data.data.content);
      toast.success(data.data.content.isSaved ? 'Saved!' : 'Removed from saved');
    } catch {
      toast.error('Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleFavorite = async () => {
    setSaving(true);
    try {
      const { data } = await contentAPI.update(content._id, { isSaved: content.isSaved, isFavorite: !content.isFavorite });
      onUpdate?.(data.data.content);
      toast.success(data.data.content.isFavorite ? 'Added to favorites!' : 'Removed from favorites');
    } catch {
      toast.error('Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this content?')) return;
    try {
      await contentAPI.delete(content._id);
      onDelete?.(content._id);
      toast.success('Deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleExportPDF = () => {
    exportToPDF(content.generatedContent, content.topic, content.platform);
    toast.success('PDF exported!');
  };

  const previewText = content.generatedContent.length > 200 && !expanded
    ? content.generatedContent.slice(0, 200) + '...'
    : content.generatedContent;

  return (
    <div className="glass-card p-5 space-y-4 animate-fade-in">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`platform-badge border ${PLATFORM_COLORS[content.platform]}`}>
            {PLATFORM_ICONS[content.platform]} {content.platform}
          </span>
          <span className="platform-badge bg-white/8 text-gray-400 border border-white/10">
            {content.tone}
          </span>
          {content.isFavorite && <span className="text-yellow-400">⭐</span>}
          {content.isSaved && <span className="text-green-400 text-xs">Saved</span>}
        </div>
        <span className="text-xs text-gray-500 flex-shrink-0">
          {new Date(content.createdAt).toLocaleDateString()}
        </span>
      </div>

      <div>
        <p className="text-sm font-medium text-gray-300 mb-2">
          Topic: <span className="text-white">{content.topic}</span>
        </p>
        <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{previewText}</p>
        {content.generatedContent.length > 200 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-purple-400 text-xs mt-1 hover:text-purple-300 transition-colors"
          >
            {expanded ? 'Show less' : 'Show more'}
          </button>
        )}
      </div>

      {content.hashtags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {content.hashtags.map((tag, i) => (
            <span key={i} className="text-xs text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 pt-1 border-t border-white/8 flex-wrap">
        <button onClick={handleCopy} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white px-2 py-1 rounded-lg hover:bg-white/8 transition-all">
          📋 Copy
        </button>
        <button onClick={handleExportPDF} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white px-2 py-1 rounded-lg hover:bg-white/8 transition-all">
          📄 PDF
        </button>
        <button onClick={handleToggleFavorite} disabled={saving} className="flex items-center gap-1 text-xs text-gray-400 hover:text-yellow-400 px-2 py-1 rounded-lg hover:bg-white/8 transition-all">
          {content.isFavorite ? '⭐' : '☆'} {content.isFavorite ? 'Unfave' : 'Favorite'}
        </button>
        <button onClick={handleToggleSave} disabled={saving} className="flex items-center gap-1 text-xs text-gray-400 hover:text-green-400 px-2 py-1 rounded-lg hover:bg-white/8 transition-all">
          {content.isSaved ? '🔖' : '📌'} {content.isSaved ? 'Unsave' : 'Save'}
        </button>
        <button onClick={handleDelete} className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-400 px-2 py-1 rounded-lg hover:bg-white/8 transition-all ml-auto">
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}
