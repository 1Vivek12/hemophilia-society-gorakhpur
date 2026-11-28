import React from 'react';
import { Hospital, UserCheck, Stethoscope, HeartHandshake, Shield, Sparkles } from 'lucide-react';
import { KeyAssociation as KeyAssociationType } from '../types';

interface KeyAssociationProps {
  association: KeyAssociationType;
  onViewDoctors: () => void;
  onContactLeadership: () => void;
}

export const KeyAssociation: React.FC<KeyAssociationProps> = ({
  association,
  onViewDoctors,
  onContactLeadership,
}) => {
  return (
    <section className="py-12 sm:py-20 bg-slate-950 text-white relative overflow-hidden">
      {/* Accent glow lighting */}
      <div className="absolute top-0 right-1/4 w-80 sm:w-96 h-80 sm:h-96 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 sm:w-96 h-80 sm:h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-rose-400 bg-rose-950/80 px-3.5 py-1.5 rounded-full border border-rose-800">
            Pillars of Care & Leadership
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight mt-2.5">
            Clinical Alliances & Chapter Leadership
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5 max-w-lg mx-auto">
            Bridging compassionate humanitarian commitment with Gorakhpur's top medical infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Card 1: Smt. Anju Verma */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 flex flex-col justify-between hover:border-rose-500/50 transition-all duration-300 shadow-xl group">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-red-600 flex items-center justify-center text-white shadow-lg shadow-rose-600/30 group-hover:scale-105 transition-transform">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-black text-rose-400 uppercase tracking-wider block">
                    {association.leaderRole}
                  </span>
                  <h3 className="font-display text-lg font-black text-white">
                    {association.leaderName}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-xs text-slate-300 leading-relaxed font-normal">
                {association.leaderBio}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-rose-300 font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                7+ Yrs Grassroots Leader
              </span>
              <button
                onClick={onContactLeadership}
                className="text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 px-3.5 py-1.5 rounded-xl transition-colors active:scale-95"
              >
                Connect
              </button>
            </div>
          </div>

          {/* Card 2: Buddha Hospital Gorakhpur */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 flex flex-col justify-between hover:border-emerald-500/50 transition-all duration-300 shadow-xl group">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/30 group-hover:scale-105 transition-transform">
                  <Hospital className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-black text-emerald-400 uppercase tracking-wider block">
                    Primary Clinical Partner
                  </span>
                  <h3 className="font-display text-lg font-black text-white">
                    {association.hospitalPartner}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-xs text-slate-300 leading-relaxed font-normal">
                {association.hospitalDescription}
              </p>

              <div className="mt-3.5 p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 text-[11px] text-slate-300 space-y-1">
                <p className="text-emerald-400 font-bold">✓ 24x7 Bleed Triage & Factor Infusion Bed</p>
                <p className="text-slate-400">✓ Emergency Coagulation Monitoring & ICU Support</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-emerald-300 font-bold flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                Emergency Ready
              </span>
              <button
                onClick={onViewDoctors}
                className="text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 px-3.5 py-1.5 rounded-xl transition-colors active:scale-95"
              >
                View Doctors
              </button>
            </div>
          </div>

          {/* Card 3: BRD Medical College & Specialists */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 flex flex-col justify-between hover:border-sky-500/50 transition-all duration-300 shadow-xl group md:col-span-2 lg:col-span-1">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-sky-600/30 group-hover:scale-105 transition-transform">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-black text-sky-400 uppercase tracking-wider block">
                    Academic & Diagnostic Partner
                  </span>
                  <h3 className="font-display text-lg font-black text-white">
                    {association.collegePartner}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-xs text-slate-300 leading-relaxed font-normal">
                {association.collegeDescription}
              </p>

              <div className="mt-3.5 p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 text-[11px] text-slate-300 space-y-1">
                <p className="text-sky-400 font-bold">✓ Pediatric Hematology & Genetic Screening</p>
                <p className="text-slate-400">✓ Factor Inhibitor Diagnostics & Orthopedic Clinic</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-sky-300 font-bold flex items-center gap-1">
                <HeartHandshake className="w-3.5 h-3.5 text-sky-400" />
                Specialist Network
              </span>
              <button
                onClick={onViewDoctors}
                className="text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 px-3.5 py-1.5 rounded-xl transition-colors active:scale-95"
              >
                Meet Specialists
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
