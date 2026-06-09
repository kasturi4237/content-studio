export default function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12', xl: 'w-16 h-16' };
  return (
    <div className={`${sizes[size]} ${className}`}>
      <div className="w-full h-full rounded-full border-2 border-white/10 border-t-purple-500 animate-spin" />
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-white/10 border-t-purple-500 animate-spin" />
        <p className="text-gray-400 text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="glass-card p-5 space-y-3 animate-pulse">
      <div className="flex justify-between items-start">
        <div className="h-4 bg-white/10 rounded w-1/3 shimmer-bg" />
        <div className="h-5 w-16 bg-white/10 rounded-full shimmer-bg" />
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-white/10 rounded w-full shimmer-bg" />
        <div className="h-3 bg-white/10 rounded w-5/6 shimmer-bg" />
        <div className="h-3 bg-white/10 rounded w-4/6 shimmer-bg" />
      </div>
      <div className="flex gap-2">
        <div className="h-5 w-12 bg-white/10 rounded-full shimmer-bg" />
        <div className="h-5 w-14 bg-white/10 rounded-full shimmer-bg" />
      </div>
    </div>
  );
}
