import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Video, 
  Play, 
  X, 
  Calendar, 
  Sparkles, 
  Tag, 
  Maximize2 
} from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryPageProps {
  gallery: GalleryItem[];
  onOpenDonate: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ gallery, onOpenDonate }) => {
  const [activeTab, setActiveTab] = useState<'photo' | 'video'>('photo');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePhotoModal, setActivePhotoModal] = useState<GalleryItem | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState<GalleryItem | null>(null);

  const categories = [
    'All',
    'Factor Distribution',
    'Camps & Workshops',
    'Celebrations',
    'Patient Smiles',
    'Clinical Sessions',
  ];

  const filteredItems = gallery.filter((item) => {
    const matchesTab = item.type === activeTab;
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    return matchesTab && matchesCategory;
  });

  // Convert youtube watch URL to embed URL if needed
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/80 border border-rose-200 text-rose-900 text-xs font-bold mb-3">
            <ImageIcon className="w-4 h-4 text-rose-600" />
            <span>Documenting 7 Years of Smiles & Care</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Photos & Video Archive
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Visual glimpses of our monthly factor distribution camps, physiotherapy sessions, World Hemophilia Day rallies, and patient courage across Gorakhpur.
          </p>
        </div>

        {/* Tab Selector & Category Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-center">
            <div className="bg-slate-100 p-1 rounded-2xl flex items-center gap-1">
              <button
                onClick={() => setActiveTab('photo')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                  activeTab === 'photo'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Photos ({gallery.filter((g) => g.type === 'photo').length})</span>
              </button>

              <button
                onClick={() => setActiveTab('video')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                  activeTab === 'video'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>Videos ({gallery.filter((g) => g.type === 'video').length})</span>
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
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
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
            <ImageIcon className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">No media items in this category</p>
            <p className="text-xs text-slate-400 mt-1">Upload new photos and videos via the Admin Panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  if (item.type === 'photo') setActivePhotoModal(item);
                  else setActiveVideoModal(item);
                }}
                className="group cursor-pointer bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  <img
                    src={item.type === 'video' ? item.thumbnailUrl || item.url : item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800';
                    }}
                  />

                  {/* Category Tag */}
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-900/80 text-white backdrop-blur-xs uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  {/* Play icon overlay for video */}
                  {item.type === 'video' && (
                    <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center group-hover:bg-slate-950/40 transition-colors">
                      <div className="w-14 h-14 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-white ml-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Zoom hint for photos */}
                  {item.type === 'photo' && (
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="p-2 rounded-lg bg-slate-900/80 text-white">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-rose-500" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-rose-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Photo Lightbox Modal */}
        {activePhotoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
              <button
                onClick={() => setActivePhotoModal(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-h-[70vh] flex items-center justify-center bg-black">
                <img
                  src={activePhotoModal.url}
                  alt={activePhotoModal.title}
                  className="max-h-[70vh] w-auto object-contain mx-auto"
                />
              </div>

              <div className="p-5 bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block">
                    {activePhotoModal.category} • {activePhotoModal.date}
                  </span>
                  <h3 className="text-lg font-black text-white mt-0.5">
                    {activePhotoModal.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                    {activePhotoModal.description}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setActivePhotoModal(null);
                    onOpenDonate();
                  }}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2 rounded-xl shrink-0"
                >
                  Sponsor a Factor Dose
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Video Player Modal */}
        {activeVideoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative max-w-3xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
              <button
                onClick={() => setActiveVideoModal(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="aspect-16/9 w-full bg-black">
                <iframe
                  src={getEmbedUrl(activeVideoModal.url)}
                  title={activeVideoModal.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                ></iframe>
              </div>

              <div className="p-5 bg-slate-900 text-white">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block">
                  {activeVideoModal.category} • {activeVideoModal.date}
                </span>
                <h3 className="text-lg font-black text-white mt-0.5">
                  {activeVideoModal.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {activeVideoModal.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
