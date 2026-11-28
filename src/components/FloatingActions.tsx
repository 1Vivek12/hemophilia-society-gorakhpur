import React, { useState } from 'react';
import { Phone, MessageCircle, AlertTriangle, X, ShieldAlert, Heart, CheckCircle2 } from 'lucide-react';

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
      {/* Floating Emergency Guide Dialog / Bottom Sheet on Mobile */}
      {showEmergencyQuickGuide && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div 
            onClick={() => setShowEmergencyQuickGuide(false)} 
            className="absolute inset-0"
          />

          <div className="relative bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-rose-100 max-h-[85vh] overflow-y-auto z-10 animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200">
            {/* Mobile swipe indicator */}
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden" />

            <button
              onClick={() => setShowEmergencyQuickGuide(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
              aria-label="Close guide"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 text-rose-600 mb-3.5">
              <div className="p-2.5 bg-rose-100 rounded-2xl text-rose-700 shadow-xs">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-lg sm:text-xl">
                  Emergency Bleed Protocol
                </h3>
                <p className="text-xs text-rose-600 font-semibold">
                  Buddha Hospital & Gorakhpur Chapter Triage
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 bg-rose-50/70 p-4 rounded-2xl border border-rose-100">
              <p className="font-bold text-slate-900 flex items-center gap-1.5 text-xs uppercase tracking-wider text-rose-800">
                <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0" />
                Immediate Action Steps (R.I.C.E. Protocol):
              </p>
              <ul className="space-y-2 text-slate-700 text-xs sm:text-xs leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="font-black text-rose-700 bg-white px-1.5 py-0.5 rounded border border-rose-200 shrink-0">R</span>
                  <span><strong>REST:</strong> Stop movement immediately. Immobilize & support injured joint.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-black text-rose-700 bg-white px-1.5 py-0.5 rounded border border-rose-200 shrink-0">I</span>
                  <span><strong>ICE:</strong> Apply cold pack with cloth for 15-20 min (never direct ice on skin).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-black text-rose-700 bg-white px-1.5 py-0.5 rounded border border-rose-200 shrink-0">C</span>
                  <span><strong>COMPRESSION:</strong> Wrap lightly with crepe bandage if external bleed.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-black text-rose-700 bg-white px-1.5 py-0.5 rounded border border-rose-200 shrink-0">E</span>
                  <span><strong>ELEVATION:</strong> Keep the bleeding limb elevated above heart level.</span>
                </li>
                <li className="flex items-start gap-2 bg-white/80 p-2.5 rounded-xl border border-rose-200 text-rose-900">
                  <Heart className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span><strong>FACTOR INFUSION:</strong> Rush to Buddha Hospital or call our 24x7 helpline for urgent Factor VIII / IX dose.</span>
                </li>
              </ul>

              <div className="p-3 bg-amber-100/90 text-amber-950 rounded-xl text-xs font-bold border border-amber-200">
                ⚠️ Strict Medical Warning: NEVER give Aspirin, Brufen, or Intramuscular (IM) injections!
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${cleanPhone}`}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-extrabold text-xs sm:text-sm py-3 px-3 rounded-2xl shadow-md shadow-rose-600/30 transition-all active:scale-95"
              >
                <Phone className="w-4 h-4" />
                <span>Call Helpline</span>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm py-3 px-3 rounded-2xl shadow-md shadow-emerald-600/30 transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Floating Action Buttons on Desktop & Mobile */}
      <aside aria-label="Quick Actions" className="fixed bottom-[74px] md:bottom-8 right-3.5 md:right-8 z-40 flex flex-col items-end gap-2.5 select-none">
        {/* Quick Bleed Protocol Trigger */}
        <button
          onClick={() => setShowEmergencyQuickGuide(true)}
          className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full shadow-lg shadow-amber-500/25 flex items-center gap-1.5 border-2 border-white transform hover:scale-105 active:scale-95 transition-all"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-slate-950 fill-amber-300" />
          <span className="hidden sm:inline font-bold">Emergency Protocol</span>
          <span className="sm:hidden font-extrabold text-[11px]">Protocol</span>
        </button>

        {/* WhatsApp Direct Floating Button */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Chat with Hemophilia Society Gorakhpur"
          className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs p-3 sm:px-4 sm:py-3 rounded-full shadow-xl shadow-emerald-600/35 border-2 border-white transform hover:scale-105 active:scale-95 transition-all"
        >
          <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
          <span className="hidden md:inline font-bold">WhatsApp Support</span>
        </a>
      </aside>
    </>
  );
};
