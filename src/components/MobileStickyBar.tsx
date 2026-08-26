import React from 'react';
import { Home, ShieldAlert, Users, Image as ImageIcon, Phone, Heart } from 'lucide-react';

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
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'contact', label: 'Helpline', icon: Phone },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] px-2 py-1.5 pb-safe">
      <div className="flex items-center justify-around relative">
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
              className={`flex flex-col items-center justify-center min-w-[56px] py-1 px-1 rounded-xl transition-all ${
                isActive ? 'text-rose-600 font-bold' : 'text-slate-500 font-medium'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px] scale-105' : 'stroke-[1.8px]'}`} />
              <span className="text-[10px] mt-0.5 tracking-tight">{tab.label}</span>
            </button>
          );
        })}

        {/* Center Donate Floating Pill */}
        <div className="relative -top-4 flex flex-col items-center">
          <button
            onClick={onOpenDonate}
            aria-label="Donate Factor Support"
            className="w-13 h-13 rounded-full bg-gradient-to-tr from-rose-600 via-rose-500 to-red-600 text-white flex items-center justify-center shadow-lg shadow-rose-600/40 border-3 border-white transform active:scale-95 transition-all"
          >
            <Heart className="w-6 h-6 fill-white" />
          </button>
          <span className="text-[10px] font-black text-rose-700 tracking-tight mt-0.5">
            DONATE
          </span>
        </div>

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
              className={`flex flex-col items-center justify-center min-w-[56px] py-1 px-1 rounded-xl transition-all ${
                isActive ? 'text-rose-600 font-bold' : 'text-slate-500 font-medium'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px] scale-105' : 'stroke-[1.8px]'}`} />
              <span className="text-[10px] mt-0.5 tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
