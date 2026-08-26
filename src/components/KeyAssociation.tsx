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
    <section className="py-14 bg-slate-900 text-white relative overflow-hidden">
      {/* Accent glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-rose-400 bg-rose-950/80 px-3 py-1 rounded-full border border-rose-800">
            Pillars of Care & Leadership
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-2">
            Clinical Alliances & Chapter Leadership
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Bridging compassionate humanitarian commitment with Gorakhpur's top medical infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Smt. Anju Verma */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-6 flex flex-col justify-between hover:border-rose-500/50 transition-colors shadow-lg">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-red-600 flex items-center justify-center text-white shadow-md">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider block">
                    {association.leaderRole}
                  </span>
                  <h3 className="text-lg font-black text-white">
                    {association.leaderName}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {association.leaderBio}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-rose-300 font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                7+ Yrs Relentless Advocacy
              </span>
              <button
                onClick={onContactLeadership}
                className="text-xs font-bold text-white bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-lg transition-colors"
              >
                Connect
              </button>
            </div>
          </div>

          {/* Card 2: Buddha Hospital Gorakhpur */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-6 flex flex-col justify-between hover:border-rose-500/50 transition-colors shadow-lg">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md">
                  <Hospital className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                    Primary Clinical Partner
                  </span>
                  <h3 className="text-lg font-black text-white">
                    {association.hospitalPartner}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {association.hospitalDescription}
              </p>

              <div className="mt-3 p-2.5 bg-slate-900/80 rounded-xl border border-slate-700/50 text-[11px] text-slate-300 space-y-1">
                <p className="text-emerald-400 font-semibold">✓ 24x7 Bleed Triage & Factor Infusion Bed</p>
                <p className="text-slate-400">✓ Emergency Coagulation Monitoring & ICU Support</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-emerald-300 font-semibold flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" />
                Emergency Ready
              </span>
              <button
                onClick={onViewDoctors}
                className="text-xs font-bold text-white bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-lg transition-colors"
              >
                View Doctors
              </button>
            </div>
          </div>

          {/* Card 3: BRD Medical College & Specialists */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-6 flex flex-col justify-between hover:border-rose-500/50 transition-colors shadow-lg">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-md">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wider block">
                    Academic & Diagnostic Partner
                  </span>
                  <h3 className="text-lg font-black text-white">
                    {association.collegePartner}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {association.collegeDescription}
              </p>

              <div className="mt-3 p-2.5 bg-slate-900/80 rounded-xl border border-slate-700/50 text-[11px] text-slate-300 space-y-1">
                <p className="text-sky-400 font-semibold">✓ Pediatric Hematology & Genetic Screening</p>
                <p className="text-slate-400">✓ Factor Inhibitor Diagnostics & Orthopedic Clinic</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-sky-300 font-semibold flex items-center gap-1">
                <HeartHandshake className="w-3.5 h-3.5" />
                Specialist Network
              </span>
              <button
                onClick={onViewDoctors}
                className="text-xs font-bold text-white bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-lg transition-colors"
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
