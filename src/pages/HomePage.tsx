import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ImpactCounters } from '../components/ImpactCounters';
import { KeyAssociation } from '../components/KeyAssociation';
import { InstantDonation } from '../components/InstantDonation';
import { ActivityFeed } from '../components/ActivityFeed';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Heart, 
  CheckCircle2, 
  PhoneCall, 
  ArrowRight, 
  Sparkles, 
  Stethoscope, 
  Users 
} from 'lucide-react';
import { NGOData } from '../types';

interface HomePageProps {
  data: NGOData;
  onNavigate: (page: string) => void;
  onOpenDonateModal: (amount?: number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ data, onNavigate, onOpenDonateModal }) => {
  return (
    <div className="space-y-0">
      {/* 1. Hero Section with emotional CTA */}
      <HeroSection
        content={data.home}
        onOpenDonate={() => onOpenDonateModal(3000)}
        onExploreAwareness={() => onNavigate('awareness')}
        onViewDoctors={() => onNavigate('doctors')}
      />

      {/* 2. Impact Counters (7 Years of Impact) */}
      <ImpactCounters metrics={data.home.impactMetrics} />

      {/* 3. Problem Statement / Purvanchal Reality Section */}
      <section className="py-14 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-rose-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-10 translate-y-10">
              <ShieldAlert className="w-96 h-96 text-white" />
            </div>

            <div className="relative z-10 max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-500/20 text-rose-300 rounded-full text-xs font-bold border border-rose-500/30">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>The Gorakhpur & Eastern UP Reality</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                {data.home.problemHeadline}
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
                {data.home.problemDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
                  <span className="text-rose-400 font-extrabold text-sm block">1 in 10,000</span>
                  <p className="text-xs text-slate-300 mt-0.5">Estimated live births affected with Factor VIII/IX deficiency.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
                  <span className="text-rose-400 font-extrabold text-sm block">₹4,000 - ₹12,000</span>
                  <p className="text-xs text-slate-300 mt-0.5">Average retail cost per factor vial in private chemist stores.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
                  <span className="text-emerald-400 font-extrabold text-sm block">100% Free</span>
                  <p className="text-xs text-slate-300 mt-0.5">Emergency factor provided by our society to needy families.</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('awareness')}
                  className="bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <span>Learn Symptoms & R.I.C.E. Care</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onOpenDonateModal(3000)}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Sponsor a Factor Dose</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Instant Donation Section with UPI QR & Bank details */}
      <InstantDonation
        donation={data.donation}
        onOpenModalWithAmount={(amt) => onOpenDonateModal(amt)}
      />

      {/* 5. Daily Updates / Activity Feed */}
      <ActivityFeed
        activities={data.activities}
        onOpenAdmin={() => onNavigate('admin')}
      />

      {/* 6. Key Association (Smt. Anju Verma, Buddha Hospital, BRD Medical College) */}
      <KeyAssociation
        association={data.home.keyAssociation}
        onViewDoctors={() => onNavigate('doctors')}
        onContactLeadership={() => onNavigate('contact')}
      />

      {/* 7. Doctors Spotlight Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                Medical Directorate
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
                Specialist Doctors & Medical Advisors
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Leading hematologists, pediatricians, orthopedic surgeons, and physiotherapists volunteering with our chapter.
              </p>
            </div>

            <button
              onClick={() => onNavigate('doctors')}
              className="text-xs font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1 self-start md:self-auto py-2 px-4 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors"
            >
              <span>View All Doctors & Schedule</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.doctors.slice(0, 3).map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-rose-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <img
                      src={doctor.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'}
                      alt={doctor.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-xs"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600';
                      }}
                    />
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm leading-snug">
                        {doctor.name}
                      </h3>
                      <p className="text-xs text-rose-600 font-semibold">{doctor.hospital}</p>
                      <span className="text-[10px] text-slate-400 font-medium">{doctor.experience}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {doctor.designation} - {doctor.specialization}
                  </p>

                  <div className="flex flex-wrap gap-1 mt-3">
                    {doctor.badges?.slice(0, 2).map((badge, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 text-[11px] truncate max-w-[170px]">{doctor.availability}</span>
                  <button
                    onClick={() => onNavigate('doctors')}
                    className="text-xs font-bold text-rose-600 hover:text-rose-800"
                  >
                    Consult Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
