import React, { useState } from 'react';
import { Phone, MessageCircle, AlertTriangle, X, ShieldAlert } from 'lucide-react';

interface FloatingActionsProps {
  emergencyNumber: string;
  whatsappNumber: string;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ emergencyNumber, whatsappNumber }) => {
  const [showEmergencyQuickGuide, setShowEmergencyQuickGuide] = useState(false);

  const cleanPhone = emergencyNumber.replace(/[^0-9+]/g, '');
  const cleanWa = whatsappNumber.replace(/[^0-9]/g, '');
  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    'Hello Hemophilia Society Gorakhpur, I need urgent factor assistance / information regarding a patient in Gorakhpur.'
  )}`;

  return (
    <>
      {/* Floating Emergency Guide Dialog */}
      {showEmergencyQuickGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-rose-100 relative">
            <button
              onClick={() => setShowEmergencyQuickGuide(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 text-rose-600 mb-3">
              <div className="p-2.5 bg-rose-100 rounded-xl">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">
                  Emergency Bleed Protocol
                </h3>
                <p className="text-xs text-rose-600 font-semibold">
                  Buddha Hospital & Gorakhpur Chapter
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-600 bg-rose-50/70 p-3.5 rounded-xl border border-rose-100">
              <p className="font-bold text-slate-800">
                Immediate Action Steps (R.I.C.E. Protocol):
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                <li><strong>REST:</strong> Stop movement immediately. Support injured joint.</li>
                <li><strong>ICE:</strong> Apply wrapped ice pack for 15-20 min (never direct ice).</li>
                <li><strong>COMPRESSION:</strong> Apply light crepe bandage if external/limb.</li>
                <li><strong>ELEVATION:</strong> Keep bleed site elevated above heart level.</li>
                <li><strong>FACTOR:</strong> Call our 24x7 helpline for urgent Factor VIII / IX infusion at Buddha Hospital Gorakhpur.</li>
              </ul>
              <div className="p-2 bg-amber-100 text-amber-900 rounded-lg text-[11px] font-semibold">
                ⚠️ Never give Aspirin, Brufen, or Intramuscular (IM) injections!
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={`tel:${cleanPhone}`}
                className="w-full flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-md transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Helpline</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Floating Action Buttons on Desktop & Mobile */}
      <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-40 flex flex-col items-end gap-3 select-none">
        {/* Quick Bleed Protocol Trigger */}
        <button
          onClick={() => setShowEmergencyQuickGuide(true)}
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs px-3 py-1.5 rounded-full shadow-lg shadow-amber-500/30 flex items-center gap-1.5 border-2 border-white transform hover:scale-105 active:scale-95 transition-all"
        >
          <AlertTriangle className="w-4 h-4 text-slate-950 fill-amber-300" />
          <span className="hidden sm:inline">Emergency Protocol</span>
          <span className="sm:hidden">Protocol</span>
        </button>

        {/* WhatsApp Direct Floating Button */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Chat with Hemophilia Society Gorakhpur"
          className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-xl shadow-emerald-600/30 hover:shadow-2xl hover:scale-110 active:scale-95 transition-all duration-200 border-2 border-white group relative"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
          <span className="absolute right-15 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-md hidden sm:block">
            WhatsApp 24/7 Support
          </span>
        </a>

        {/* 24/7 Direct Call Floating Button */}
        <a
          href={`tel:${cleanPhone}`}
          aria-label="Call Hemophilia Society 24/7 Helpline"
          className="w-13 h-13 rounded-full bg-gradient-to-tr from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white flex items-center justify-center shadow-xl shadow-rose-600/30 hover:shadow-2xl hover:scale-110 active:scale-95 transition-all duration-200 border-2 border-white group relative"
        >
          <Phone className="w-6 h-6 animate-pulse" />
          <span className="absolute right-15 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-md hidden sm:block">
            Emergency Call: {emergencyNumber}
          </span>
        </a>
      </div>
    </>
  );
};
