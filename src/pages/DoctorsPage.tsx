import React, { useState } from 'react';
import { 
  Stethoscope, 
  Hospital, 
  Calendar, 
  Phone, 
  Sparkles,
  Search
} from 'lucide-react';
import { Doctor } from '../types';

interface DoctorsPageProps {
  doctors: Doctor[];
  onOpenDonate: () => void;
  onOpenAdmin?: () => void;
}

export const DoctorsPage: React.FC<DoctorsPageProps> = ({ doctors, onOpenDonate }) => {
  const [selectedHospital, setSelectedHospital] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sort by priority order
  const sortedDoctors = [...doctors].sort((a, b) => (a.priority || 99) - (b.priority || 99));

  const filteredDoctors = sortedDoctors.filter((doc) => {
    const matchesHospital = selectedHospital === 'All' || doc.hospital.includes(selectedHospital) || doc.hospital === selectedHospital;
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesHospital && matchesSearch;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/90 border border-rose-200 text-rose-900 text-xs font-black mb-3">
            <Stethoscope className="w-4 h-4 text-rose-600" />
            <span>Clinical Directorate & Medical Advisory Board</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Doctors & Clinical Partners
          </h1>
          <p className="text-xs sm:text-base text-slate-600 mt-2.5 leading-relaxed max-w-2xl mx-auto font-normal">
            Distinguished hematologists, pediatricians, orthopedic surgeons, and physiotherapists collaborating with Buddha Hospital & BRD Medical College Gorakhpur.
          </p>
        </div>

        {/* Search & Hospital Filter Bar */}
        <div className="bg-white p-3.5 sm:p-5 rounded-3xl border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
          {/* Hospital pills (Horizontally scrollable on mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar -mx-1 px-1">
            {['All', 'Buddha Hospital', 'BRD Medical College', 'Rehab Clinic'].map((item) => {
              const isSelected =
                item === 'All'
                  ? selectedHospital === 'All'
                  : selectedHospital.includes(item);
              return (
                <button
                  key={item}
                  onClick={() => {
                    if (item === 'All') setSelectedHospital('All');
                    else if (item === 'Buddha Hospital') setSelectedHospital('Buddha Hospital, Gorakhpur');
                    else if (item === 'BRD Medical College') setSelectedHospital('BRD Medical College, Gorakhpur');
                    else setSelectedHospital('Hemophilia Society Rehab Clinic, Gorakhpur');
                  }}
                  className={`text-xs font-bold px-3.5 py-2 rounded-xl whitespace-nowrap transition-all border active:scale-95 ${
                    isSelected
                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs font-black'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search doctor, specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden font-medium text-slate-800"
            />
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredDoctors.map((doc, idx) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Photo & Priority badge */}
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  <img
                    src={doc.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'}
                    alt={doc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600';
                    }}
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 rounded-md">
                      #{doc.priority || idx + 1}
                    </span>
                    {doc.priority === 1 && (
                      <span className="bg-rose-600 text-white text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-xs">
                        Chief Advisor
                      </span>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 sm:p-6 space-y-3">
                  <div>
                    <h3 className="font-display font-black text-slate-900 text-lg leading-snug group-hover:text-rose-700 transition-colors">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-bold text-rose-600 mt-0.5 flex items-center gap-1">
                      <Hospital className="w-3.5 h-3.5 shrink-0" />
                      <span>{doc.hospital}</span>
                    </p>
                  </div>

                  <div className="bg-slate-50/90 p-3 rounded-2xl border border-slate-100 text-xs text-slate-700 space-y-1 font-normal">
                    <p><strong className="text-slate-900">Role:</strong> {doc.designation}</p>
                    <p><strong className="text-slate-900">Specialty:</strong> {doc.specialization}</p>
                    <p className="text-[11px] text-slate-500"><strong>Experience:</strong> {doc.experience}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-normal">
                    {doc.bio}
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {doc.badges?.map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="text-[10px] font-bold bg-rose-50 text-rose-800 border border-rose-100/80 px-2.5 py-0.5 rounded-full"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer with Availability & Contact */}
              <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-3 border-t border-slate-100 bg-slate-50/50 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[11px] text-slate-600">
                  <Calendar className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span className="truncate">{doc.availability}</span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <a
                    href={`tel:${(doc.contactInfo || '+91 94152 11456').replace(/[^0-9+]/g, '')}`}
                    className="text-xs font-bold text-slate-800 hover:text-rose-600 flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-rose-600" />
                    <span>{doc.contactInfo || 'Helpline'}</span>
                  </a>
                  <button
                    onClick={onOpenDonate}
                    className="text-xs font-black bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-xl transition-colors active:scale-95"
                  >
                    Sponsor Factor
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clinical Collaboration Info Banner */}
        <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200/90 shadow-md flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-rose-600">
              <Sparkles className="w-4 h-4" />
              <span>Are you a Medical Specialist or Physiotherapist in Purvanchal?</span>
            </div>
            <h3 className="font-display text-xl font-black text-slate-900">
              Join the Hemophilia Society Medical Advisory Board
            </h3>
            <p className="text-xs text-slate-600 max-w-xl font-normal">
              We welcome hematologists, pediatricians, orthopedic surgeons, dental surgeons, and physiotherapists to offer clinical consultations or volunteer support.
            </p>
          </div>

          <a
            href="tel:+919415211456"
            className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-all whitespace-nowrap text-center active:scale-95"
          >
            Connect with Smt. Anju Verma
          </a>
        </div>
      </div>
    </div>
  );
};
