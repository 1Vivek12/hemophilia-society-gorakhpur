import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  User, 
  Tag, 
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
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Factor Distribution':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Physiotherapy Workshop':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'World Hemophilia Day':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
              Grassroots Action Feed
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
              Daily Updates & Field Operations
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Real-time records of factor infusions, medical camps, and patient recovery stories in Gorakhpur.
            </p>
          </div>

          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 self-start md:self-auto py-1.5 px-3 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <span>Manage Posts (Admin)</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs font-bold px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActivities.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image container */}
                  <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                    <img
                      src={post.imageUrl || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        // fallback image if broken url
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800';
                      }}
                    />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border backdrop-blur-xs uppercase tracking-wider ${getCategoryColor(
                          post.category
                        )}`}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-semibold">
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

                    <h3 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-rose-700 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  </div>
                </div>

                {/* Footer Button */}
                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-slate-100">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-400" />
                    {post.author || 'Gorakhpur Chapter'}
                  </span>
                  <button
                    onClick={() => setActiveModalPost(post)}
                    className="text-xs font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1 transition-colors"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-100 relative my-6 max-h-[85vh] overflow-y-auto">
              <button
                onClick={() => setActiveModalPost(null)}
                className="absolute top-4 right-4 p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-16/9 rounded-2xl overflow-hidden mb-4 shadow-inner">
                <img
                  src={activeModalPost.imageUrl || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'}
                  alt={activeModalPost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${getCategoryColor(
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
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {activeModalPost.location}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-black text-slate-900 leading-tight">
                  {activeModalPost.title}
                </h3>

                <p className="text-xs font-semibold text-rose-900 bg-rose-50 p-3 rounded-xl border border-rose-100">
                  {activeModalPost.summary}
                </p>

                <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line space-y-2 pt-2">
                  {activeModalPost.content}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Author: <strong>{activeModalPost.author || 'Anju Verma, Gorakhpur'}</strong></span>
                  <button
                    onClick={() => setActiveModalPost(null)}
                    className="bg-slate-900 text-white font-bold px-4 py-2 rounded-xl text-xs"
                  >
                    Close Story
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
