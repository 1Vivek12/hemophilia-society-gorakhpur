import React from 'react';
import { 
  Award, 
  Heart, 
  ShieldCheck, 
  Target, 
  Eye, 
  CheckCircle, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { AboutContent } from '../types';

interface AboutPageProps {
  about: AboutContent;
  onOpenDonate: () => void;
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ about, onOpenDonate, onNavigate }) => {
  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-14">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/90 border border-rose-200 text-rose-900 text-xs font-black mb-3">
            <Award className="w-4 h-4 text-rose-600" />
            <span>7-Year Registered Legacy (2017 - 2024+)</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Our 7-Year Lifesaving Journey in Eastern UP
          </h1>
          <p className="text-xs sm:text-base text-slate-600 mt-2 sm:mt-3 leading-relaxed max-w-2xl mx-auto font-normal">
            From emergency bedside factor supplies to a full-fledged patient advocacy and clinical care ecosystem for Purvanchal.
          </p>
        </div>

        {/* Founder & Genesis Story */}
        <div className="bg-white rounded-3xl p-5 sm:p-10 border border-slate-200/90 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5 relative">
              <div className="aspect-4/3 rounded-2xl overflow-hidden shadow-inner border border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
                  alt="Smt. Anju Verma addressing stakeholders in Gorakhpur"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 text-center">
                <p className="text-xs font-black text-slate-900">Smt. Anju Verma (Founder & Gen. Secretary)</p>
                <p className="text-[11px] text-slate-500 font-medium">Leading grassroots Hemophilia care across Gorakhpur</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
              <span className="text-[11px] font-black uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200/80">
                The Founding Purpose
              </span>
              <h2 className="font-display text-xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                "No Child Should Suffer Permanent Disability from Preventable Bleeds"
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {about.story}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {about.history7Years}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={onOpenDonate}
                  className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-md shadow-rose-600/30 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Support Our Mission</span>
                </button>
                <button
                  onClick={() => onNavigate('doctors')}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-all active:scale-95 text-center"
                >
                  Meet Medical Advisors
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision & Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Mission */}
          <div className="bg-white p-5 sm:p-7 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mb-4 shadow-xs">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-black text-slate-900 tracking-tight">Our Mission</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed font-normal">
                {about.mission}
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="bg-white p-5 sm:p-7 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4 shadow-xs">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-black text-slate-900 tracking-tight">Our Vision</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed font-normal">
                {about.vision}
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="bg-white p-5 sm:p-7 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4 shadow-xs">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-black text-slate-900 tracking-tight">Core Values</h3>
              <ul className="mt-2.5 space-y-2 text-xs text-slate-600">
                {about.coreValues.map((val, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium text-slate-800">{val}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 7-Year Timeline (2017 to Present) */}
        <div className="bg-white rounded-3xl p-5 sm:p-10 border border-slate-200/90 shadow-md">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-rose-600 bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200/80">
              Evolution of Care
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2.5">
              7-Year Organizational Milestones
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
              Key breakthroughs that expanded access to clotting factor across Eastern Uttar Pradesh.
            </p>
          </div>

          <div className="relative border-l-2 border-rose-200 ml-3 sm:ml-32 space-y-6 sm:space-y-8 pl-5 sm:pl-8">
            {about.milestones.map((m, idx) => (
              <div key={idx} className="relative group">
                {/* Year tag left */}
                <div className="sm:absolute sm:-left-36 top-0 mb-1.5 sm:mb-0">
                  <span className="text-[11px] sm:text-xs font-black bg-rose-600 text-white px-2.5 py-1 rounded-full shadow-xs inline-block">
                    {m.year}
                  </span>
                </div>

                {/* Marker point */}
                <div className="absolute -left-[27px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white border-4 border-rose-600 shadow-xs"></div>

                <div className="bg-slate-50/90 hover:bg-rose-50/50 p-4 sm:p-5 rounded-2xl border border-slate-200/80 transition-colors">
                  <h4 className="font-display text-base font-black text-slate-900">{m.title}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed font-normal">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Transparency & Non-Profit Registration Details */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-3xl p-5 sm:p-10 border border-slate-800 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Legal & Fiscal Transparency</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-black text-white">
                Registration, Tax & Governance Certificates
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Registered under the Societies Registration Act XXI of 1860.
              </p>
            </div>

            <button
              onClick={onOpenDonate}
              className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-all self-start md:self-auto shrink-0 active:scale-95"
            >
              Donate with 80G Tax Exemption
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6 text-xs">
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
              <span className="text-slate-400 text-[10px] uppercase font-bold block">Society Reg. No</span>
              <p className="text-white font-mono font-bold mt-1">{about.registrationNumber}</p>
            </div>

            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
              <span className="text-slate-400 text-[10px] uppercase font-bold block">PAN Card Number</span>
              <p className="text-white font-mono font-bold mt-1">{about.panNumber}</p>
            </div>

            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
              <span className="text-slate-400 text-[10px] uppercase font-bold block">80G Tax Exemption Order</span>
              <p className="text-emerald-400 font-mono font-bold mt-1 text-[11px]">{about.taxExemption80G}</p>
            </div>

            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
              <span className="text-slate-400 text-[10px] uppercase font-bold block">Governance</span>
              <p className="text-white font-semibold mt-1">
                {about.generalSecretary} (Gen. Sec.) <br />
                {about.presidentName} (President)
              </p>
            </div>
          </div>

          <div className="mt-5 p-3.5 bg-slate-800/50 rounded-2xl border border-slate-700/60 text-xs text-slate-300">
            <strong className="text-white font-bold">Registered Chapter Address:</strong> {about.registeredAddress}
          </div>
        </div>
      </div>
    </div>
  );
};
