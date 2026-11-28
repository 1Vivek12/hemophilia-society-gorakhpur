import React from 'react';
import { PhoneCall, AlertCircle, HeartHandshake, ShieldAlert } from 'lucide-react';

interface EmergencyBannerProps {
  emergencyNumber: string;
  onOpenDonate: () => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ emergencyNumber, onOpenDonate }) => {
  const cleanPhone = emergencyNumber.replace(/[^0-9+]/g, '');

  return (
    <aside
      aria-label="Emergency Announcement"
      className="bg-gradient-to-r from-rose-800 via-rose-700 to-red-800 text-white text-xs font-medium py-2 px-3 sm:px-6 shadow-xs relative z-30 border-b border-rose-900/30"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2.5">
        {/* Left: Pulsing live indicator & text */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-300 opacity-80"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>

          <span className="bg-white/15 text-rose-100 text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 text-rose-200" />
            24×7 Triage
          </span>

          <span className="hidden sm:inline text-rose-100 text-xs truncate">
            Emergency Factor Support (Gorakhpur & Purvanchal):
          </span>
          <span className="sm:hidden text-rose-100 text-[11px] truncate">
            Factor Helpline:
          </span>

          <a
            href={`tel:${cleanPhone}`}
            className="inline-flex items-center gap-1 font-extrabold text-white hover:text-rose-200 transition-colors shrink-0 bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded-md text-[11px] sm:text-xs"
          >
            <PhoneCall className="w-3 h-3 text-emerald-300 animate-pulse" />
            <span>{emergencyNumber}</span>
          </a>
        </div>

        {/* Right: Hospital triage badge & sponsor CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-1 text-rose-100 text-[11px] bg-black/15 px-2.5 py-0.5 rounded-full">
            <AlertCircle className="w-3 h-3 text-emerald-300" />
            Buddha Hospital Triage Active
          </span>

          <button
            onClick={onOpenDonate}
            className="inline-flex items-center gap-1 bg-white hover:bg-rose-50 text-rose-800 hover:text-rose-900 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold shadow-xs transition-all active:scale-95"
          >
            <HeartHandshake className="w-3.5 h-3.5 text-rose-600" />
            <span className="hidden xs:inline">Sponsor Factor</span>
            <span className="xs:hidden">Sponsor</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
