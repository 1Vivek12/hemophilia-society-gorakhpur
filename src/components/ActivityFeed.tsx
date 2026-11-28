import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  User, 
  ArrowRight, 
  X, 
  Sparkles, 
  Activity as ActivityIcon,
  ChevronRight
} from 'lucide-react';
import { ActivityPost } from '../types';

interface ActivityFeedProps {
  activities: ActivityPost[];
  onOpenAdmin?: () => void;
}

export const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities, onOpenAdmin }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalPost, setActiveModalPost] = useState<ActivityPost | null>(null);

  const categories = [
    'All',
    'Emergency Bleed Support',
    'Factor Distribution',
    'Physiotherapy Workshop',
    'World Hemophilia Day',
    'Awareness Camp',
  ];

  const filteredActivities =
    selectedCategory === 'All'
      ? activities
      : activities.filter((a) => a.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Emergency Bleed Support':
        return 'bg-rose-100/90 text-rose-800 border-rose-200';
      case 'Factor Distribution':
        return 'bg-blue-100/90 text-blue-800 border-blue-200';
      case 'Physiotherapy Workshop':
        return 'bg-emerald-100/90 text-emerald-800 border-emerald-200';
      case 'World Hemophilia Day':
        return 'bg-purple-100/90 text-purple-800 border-purple-200';
      default:
        return 'bg-amber-100/90 text-amber-800 border-amber-200';
    }
  };

  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-rose-600 bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200/80">
              Grassroots Action Feed
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mt-2.5">
              Daily Updates & Field Operations
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
              Real-time records of factor infusions, medical camps, and patient recovery stories in Gorakhpur.
            </p>
          </div>

          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 self-start sm:self-auto py-2 px-3 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors active:scale-95"
            >
              <span>Manage Posts (Admin)</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Pills Filter (Mobile horizontally scrollable without ugly scrollbar) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs font-bold px-3.5 py-2 rounded-full whitespace-nowrap transition-all border active:scale-95 ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white border-rose-600 shadow-sm shadow-rose-600/30'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200/90'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Feed Cards Grid */}
        {filteredActivities.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-3xl border border-slate-200">
            <ActivityIcon className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">No activity posts in this category yet</p>
            <p className="text-xs text-slate-400 mt-1">Add new updates from the CMS Admin Dashboard.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredActivities.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image container */}
                  <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                    <img
                      src={post.imageUrl || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800';
                      }}
                    />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-[10px] font-black px-2.5 py-1 rounded-full border backdrop-blur-md uppercase tracking-wider ${getCategoryColor(
                          post.category
                        )}`}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 space-y-2">
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-bold">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-rose-500" />
                        {post.date}
                      </span>
                      {post.location && (
                        <span className="flex items-center gap-1 truncate">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {post.location}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-extrabold text-slate-900 text-base sm:text-lg leading-snug group-hover:text-rose-700 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 flex items-center justify-between border-t border-slate-100">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1 truncate max-w-[50%]">
                    <User className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{post.author || 'Gorakhpur Chapter'}</span>
                  </span>
                  <button
                    onClick={() => setActiveModalPost(post)}
                    className="text-xs font-black text-rose-600 hover:text-rose-800 flex items-center gap-1 transition-colors active:scale-95"
                  >
                    <span>Read Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Detailed Modal */}
        {activeModalPost && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
            <div 
              onClick={() => setActiveModalPost(null)}
              className="absolute inset-0"
            />

            <div className="relative bg-white rounded-t-3xl sm:rounded-3xl max-w-xl w-full p-5 sm:p-7 shadow-2xl border border-slate-100 my-0 sm:my-6 max-h-[88vh] overflow-y-auto z-10 animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200">
              {/* Mobile swipe handle */}
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden" />

              <button
                onClick={() => setActiveModalPost(null)}
                className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-16/9 rounded-2xl overflow-hidden mb-4 shadow-sm bg-slate-100">
                <img
                  src={activeModalPost.imageUrl || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'}
                  alt={activeModalPost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${getCategoryColor(
                      activeModalPost.category
                    )}`}
                  >
                    {activeModalPost.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1 font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    {activeModalPost.date}
                  </span>
                  {activeModalPost.location && (
                    <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      {activeModalPost.location}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-black text-xl sm:text-2xl text-slate-900 leading-tight">
                  {activeModalPost.title}
                </h3>

                <p className="text-xs font-bold text-rose-950 bg-rose-50/90 p-3 rounded-2xl border border-rose-100">
                  {activeModalPost.summary}
                </p>

                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line space-y-2 pt-1 font-normal">
                  {activeModalPost.content}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Author: <strong>{activeModalPost.author || 'Gorakhpur Chapter'}</strong></span>
                  <button
                    onClick={() => setActiveModalPost(null)}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs active:scale-95 transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
