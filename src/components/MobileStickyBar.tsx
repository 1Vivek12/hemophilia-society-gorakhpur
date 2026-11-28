import React from 'react';
import { Home, ShieldAlert, Users, Phone, Heart, Sparkles } from 'lucide-react';

interface MobileStickyBarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenDonate: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ currentPage, onNavigate, onOpenDonate }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'awareness', label: 'Guide', icon: ShieldAlert },
    { id: 'doctors', label: 'Doctors', icon: Users },
    { id: 'contact', label: 'Helpline', icon: Phone },
  ];

  return (
    <nav 
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/92 backdrop-blur-2xl border-t border-slate-200/90 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] px-2 pt-1 pb-safe"
    >
      <div className="flex items-center justify-around relative max-w-md mx-auto">
        {/* First 2 tabs */}
        {tabs.slice(0, 2).map((tab) => {
          const Icon = tab.icon;
          const isActive = currentPage === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                onNavigate(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl transition-all duration-150 active:scale-95 ${
                isActive ? 'text-rose-600 font-extrabold' : 'text-slate-500 hover:text-slate-700 font-medium'
              }`}
            >
              <div className={`p-1 rounded-xl transition-all ${isActive ? 'bg-rose-50' : 'bg-transparent'}`}>
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px] scale-110 text-rose-600' : 'stroke-[1.8px]'}`} />
              </div>
              <span className={`text-[10px] tracking-tight ${isActive ? 'text-rose-700 font-bold' : 'text-slate-600'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}

        {/* Center Prominent Glowing Donate Action Pill */}
        <div className="relative -top-3.5 flex flex-col items-center px-1">
          <button
            onClick={onOpenDonate}
            aria-label="Donate Factor Support"
            className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 via-rose-500 to-red-600 text-white flex items-center justify-center shadow-lg shadow-rose-600/40 border-2 border-white transform active:scale-90 transition-all duration-150"
          >
            <Heart className="w-6 h-6 fill-white text-white animate-pulse" />
          </button>
          <span className="text-[9px] font-black text-rose-600 tracking-wider uppercase mt-0.5">
            DONATE
          </span>
        </div>

        {/* Next 2 tabs */}
        {tabs.slice(2).map((tab) => {
          const Icon = tab.icon;
          const isActive = currentPage === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                onNavigate(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl transition-all duration-150 active:scale-95 ${
                isActive ? 'text-rose-600 font-extrabold' : 'text-slate-500 hover:text-slate-700 font-medium'
              }`}
            >
              <div className={`p-1 rounded-xl transition-all ${isActive ? 'bg-rose-50' : 'bg-transparent'}`}>
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px] scale-110 text-rose-600' : 'stroke-[1.8px]'}`} />
              </div>
              <span className={`text-[10px] tracking-tight ${isActive ? 'text-rose-700 font-bold' : 'text-slate-600'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
