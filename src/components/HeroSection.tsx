import React from 'react';
import { Heart, PhoneCall, ShieldCheck, ArrowRight, Award, Hospital, Sparkles, CheckCircle2 } from 'lucide-react';
import { HomePageContent } from '../types';

interface HeroSectionProps {
  content: HomePageContent;
  onOpenDonate: () => void;
  onExploreAwareness: () => void;
  onViewDoctors: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  content,
  onOpenDonate,
  onExploreAwareness,
  onViewDoctors,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/60 via-slate-50/40 to-white pt-6 pb-12 sm:pt-12 sm:pb-20 border-b border-slate-200/80">
      {/* Background ambient lighting blobs */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 sm:w-96 h-80 sm:h-96 bg-gradient-to-br from-rose-300/30 to-red-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 sm:w-96 h-80 sm:h-96 bg-gradient-to-tr from-rose-200/25 to-amber-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Text & High-Emotion Appeal */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-100/90 border border-rose-200 text-rose-900 text-xs font-bold shadow-xs">
              <Award className="w-3.5 h-3.5 text-rose-600 shrink-0" />
              <span>{content.heroBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              {content.heroTitle}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              {content.heroSubtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1 sm:pt-2">
              <button
                onClick={onOpenDonate}
                className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black text-sm sm:text-base shadow-xl shadow-rose-600/30 hover:shadow-2xl hover:shadow-rose-600/40 transform active:scale-95 transition-all flex items-center justify-center gap-2.5"
              >
                <Heart className="w-5 h-5 fill-white" />
                <span>{content.heroCtaText}</span>
              </button>

              <a
                href={`tel:${content.emergencyNumber.replace(/[^0-9+]/g, '')}`}
                className="w-full sm:w-auto px-5 py-3.5 sm:py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 font-bold text-xs sm:text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <PhoneCall className="w-4 h-4 text-rose-600 animate-bounce" />
                <span>Emergency: {content.emergencyNumber}</span>
              </a>
            </div>

            {/* Trust tags */}
            <div className="pt-4 border-t border-slate-200/70 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-4 sm:gap-x-6 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-semibold bg-emerald-50 text-emerald-900 px-2.5 py-1 rounded-full border border-emerald-200/80">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Registered 80G Tax-Exempt NGO</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold bg-rose-50 text-rose-900 px-2.5 py-1 rounded-full border border-rose-200/80">
                <Hospital className="w-4 h-4 text-rose-600 shrink-0" />
                <span>In Association with Buddha Hospital GKP</span>
              </div>
            </div>
          </div>

          {/* Right Column: Emotional Visual Card & Quick Case Context */}
          <div className="lg:col-span-5">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-4 sm:p-6 shadow-xl border border-slate-200/90 relative overflow-hidden group">
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 mb-4 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800"
                  alt="Child receiving Factor VIII Clotting Factor care"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>
                
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-rose-700 text-[10px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-rose-600" />
                  <span>350+ Purvanchal Warriors</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
                    Lifesaving Mission
                  </span>
                  <p className="text-xs sm:text-sm font-extrabold mt-1 text-white leading-snug">
                    Emergency Factor VIII & IX Infusions at Buddha Hospital Gorakhpur
                  </p>
                </div>
              </div>

              {/* Problem Quick Highlight */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-slate-900 uppercase tracking-wider">Gorakhpur Emergency Triage</span>
                  <span className="text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                    Active Beds
                  </span>
                </div>

                <div className="bg-gradient-to-br from-rose-50/90 to-red-50/50 p-3.5 rounded-2xl border border-rose-100/90 text-xs text-slate-700 space-y-1.5">
                  <p className="font-extrabold text-rose-950 flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>Without clotting factor, a simple bump causes permanent joint crippling.</span>
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-600 pl-5">
                    Your contribution of ₹1,500 to ₹3,000 stops active joint bleeding within minutes.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={onExploreAwareness}
                    className="w-full text-xs font-extrabold text-slate-700 bg-slate-100 hover:bg-slate-200 py-3 px-3 rounded-xl transition-all flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>Symptoms & Care</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </button>
                  <button
                    onClick={onViewDoctors}
                    className="w-full text-xs font-extrabold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-100 py-3 px-3 rounded-xl transition-all flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>Our Doctors</span>
                    <ArrowRight className="w-3.5 h-3.5 text-rose-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
