import React from 'react';
import { Heart, PhoneCall, ShieldCheck, ArrowRight, Award, Hospital } from 'lucide-react';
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
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/70 via-white to-slate-50 pt-8 pb-16 md:py-20 border-b border-slate-200/80">
      {/* Background subtle elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-red-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Text & High-Emotion Appeal */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/80 border border-rose-200 text-rose-900 text-xs font-bold shadow-xs">
              <Award className="w-3.5 h-3.5 text-rose-600" />
              <span>{content.heroBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              {content.heroTitle}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {content.heroSubtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={onOpenDonate}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-rose-600/30 hover:shadow-xl hover:shadow-rose-600/40 transform active:scale-95 transition-all flex items-center justify-center gap-2.5"
              >
                <Heart className="w-5 h-5 fill-white" />
                <span>{content.heroCtaText}</span>
              </button>

              <a
                href={`tel:${content.emergencyNumber.replace(/[^0-9+]/g, '')}`}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold text-sm shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-rose-600" />
                <span>Emergency: {content.emergencyNumber}</span>
              </a>
            </div>

            {/* Trust tags */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Registered 80G Tax-Exempt NGO</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold">
                <Hospital className="w-4 h-4 text-rose-600" />
                <span>In Association with Buddha Hospital GKP</span>
              </div>
            </div>
          </div>

          {/* Right: Emotional Visual Card & Quick Case Context */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl border border-slate-200/90 relative overflow-hidden">
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 mb-4 shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800"
                  alt="Child receiving Factor VIII Clotting Factor care"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase">
                    Lifesaving Mission
                  </span>
                  <p className="text-xs font-bold mt-1 text-slate-100">
                    Emergency Factor VIII & IX Infusions at Buddha Hospital Gorakhpur
                  </p>
                </div>
              </div>

              {/* Problem Quick Highlight */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-900">Purvanchal Factor Emergency</span>
                  <span className="text-rose-600 font-extrabold">350+ Warriors Enrolled</span>
                </div>

                <div className="bg-rose-50/80 p-3 rounded-xl border border-rose-100 text-xs text-slate-700 space-y-1">
                  <p className="font-semibold text-rose-950">
                    Without clotting factor, a simple bump causes permanent joint crippling.
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Your contribution of ₹1,500 to ₹3,000 stops active joint bleeding within minutes.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={onExploreAwareness}
                    className="w-full text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 py-2.5 px-3 rounded-xl transition-colors flex items-center justify-center gap-1"
                  >
                    <span>Symptoms & Care</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={onViewDoctors}
                    className="w-full text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 py-2.5 px-3 rounded-xl transition-colors flex items-center justify-center gap-1"
                  >
                    <span>Our Doctors</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
