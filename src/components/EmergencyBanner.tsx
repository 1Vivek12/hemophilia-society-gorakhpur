import React from 'react';
import { PhoneCall, AlertCircle, HeartHandshake } from 'lucide-react';

interface EmergencyBannerProps {
  emergencyNumber: string;
  onOpenDonate: () => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ emergencyNumber, onOpenDonate }) => {
  return (
    <aside aria-label="Emergency Announcement" className="bg-rose-700 text-white text-xs sm:text-sm font-medium py-2 px-3 sm:px-4 shadow-inner relative z-30">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="bg-white/20 text-white text-[11px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
              24x7 Bleed Helpline
            </span>
            <span>Emergency Factor Support in Gorakhpur & Eastern UP:</span>
          </div>
          <a
            href={`tel:${emergencyNumber.replace(/[^0-9+]/g, '')}`}
            className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-rose-200 transition-colors ml-1"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            {emergencyNumber}
          </a>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <span className="hidden md:inline-flex items-center gap-1 text-rose-100 text-xs">
            <AlertCircle className="w-3.5 h-3.5" />
            Buddha Hospital Triage Active
          </span>
          <button
            onClick={onOpenDonate}
            className="inline-flex items-center gap-1 bg-white text-rose-800 hover:bg-rose-50 px-2.5 py-1 rounded text-xs font-bold shadow-sm transition-all transform active:scale-95"
          >
            <HeartHandshake className="w-3.5 h-3.5 text-rose-600" />
            Sponsor a Factor Dose
          </button>
        </div>
      </div>
    </aside>
  );
};
