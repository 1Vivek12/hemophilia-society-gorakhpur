import React from 'react';
import { Heart, Phone, Mail, MapPin, ShieldCheck, HeartHandshake, ArrowRight, Sparkles } from 'lucide-react';
import { ContactInfo, AboutContent } from '../types';

interface FooterProps {
  contact?: ContactInfo;
  about?: AboutContent;
  onNavigate: (page: string) => void;
  onOpenDonate: () => void;
}

export const Footer: React.FC<FooterProps> = ({ contact, about, onNavigate, onOpenDonate }) => {
  const safeContact = contact || {
    phones: ["+91 94152 11456"],
    emergencyHelpline: "+91 94152 11456",
    whatsappNumber: "919415211456",
    email: "hemophiliagkp@gmail.com",
    officeAddress: "Hemophilia Society Gorakhpur Chapter Office, Landmark: Opp. Buddha Hospital Gate 2, Medical College Road",
    landmark: "Opposite Buddha Hospital, Asuran Chowk Corridor",
    cityStateZip: "Gorakhpur, Uttar Pradesh - 273004",
    googleMapEmbedUrl: "",
    workingHours: "Office: Mon - Sat (9:00 AM - 6:00 PM) | Emergency Factor Line: 24x7 Active"
  };

  const safeAbout = about || {
    story: "",
    history7Years: "",
    mission: "",
    vision: "",
    coreValues: [],
    milestones: [],
    registrationNumber: "NGO-REG-GKP/2017/04128",
    panNumber: "AAATH8921K",
    taxExemption80G: "CIT(E)/LKO/80G/2018-19/A-1102 (Tax Deductible under Sec 80G)",
    registeredAddress: "Hemophilia Society Gorakhpur Chapter, Near Buddha Hospital, Medical College Road, Asuran Chowk, Gorakhpur, UP - 273004",
    presidentName: "Dr. S. K. Srivastava",
    generalSecretary: "Smt. Anju Verma"
  };

  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-12 sm:pt-16 pb-28 md:pb-14 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Col 1: About & Trust (5 cols on lg) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-600 flex items-center justify-center text-white shadow-lg shadow-rose-600/30">
                <Heart className="w-5 h-5 fill-white text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg font-black text-white tracking-tight leading-none">
                  Hemophilia Society
                </h3>
                <span className="text-[11px] text-rose-400 font-bold tracking-wider uppercase">
                  Gorakhpur Chapter
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-xs text-slate-400 leading-relaxed font-normal">
              Serving Purvanchal for 7 dedicated years (Est. 2017). Dedicated to saving children & adults with bleeding disorders from preventable joint deformity and fatal hemorrhages through free Factor VIII/IX distribution.
            </p>

            <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-xs text-slate-400">
              <p><span className="text-slate-200 font-bold">Reg No:</span> {safeAbout.registrationNumber}</p>
              <p><span className="text-slate-200 font-bold">80G Status:</span> {safeAbout.taxExemption80G}</p>
              <p><span className="text-slate-200 font-bold">Leadership:</span> {safeAbout.generalSecretary} (Gen. Sec.)</p>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-black text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handleNav('home')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5 py-0.5 text-slate-400 hover:text-white"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400 shrink-0" />
                  <span>Home & Feed</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5 py-0.5 text-slate-400 hover:text-white"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400 shrink-0" />
                  <span>7-Yr Legacy</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('awareness')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5 py-0.5 text-slate-400 hover:text-white"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400 shrink-0" />
                  <span>Care & Guide</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('doctors')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5 py-0.5 text-slate-400 hover:text-white"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400 shrink-0" />
                  <span>Doctors</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('gallery')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5 py-0.5 text-slate-400 hover:text-white"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400 shrink-0" />
                  <span>Gallery</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('contact')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5 py-0.5 text-slate-400 hover:text-white"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400 shrink-0" />
                  <span>Helpline</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('admin')} 
                  className="text-rose-400 hover:text-rose-300 transition-colors flex items-center gap-1.5 py-0.5 font-bold"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400 shrink-0" />
                  <span>CMS Admin</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: 24/7 Helpline & Office (3 cols on lg) */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-black text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              24/7 Helpline
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-[11px]">Emergency Factor Line (24x7):</p>
                  <a href={`tel:${safeContact.emergencyHelpline}`} className="text-rose-400 hover:underline font-mono font-bold text-xs">
                    {safeContact.emergencyHelpline}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-[11px]">Office Address:</p>
                  <p className="text-slate-400 text-[11px] leading-snug">{safeContact.officeAddress}</p>
                  <p className="text-rose-300 text-[10px] mt-0.5">{safeContact.landmark}, {safeContact.cityStateZip}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-[11px]">Email:</p>
                  <a href={`mailto:${safeContact.email}`} className="text-slate-400 hover:underline text-[11px]">
                    {safeContact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Tax Relief & Instant Donation Call (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Tax-Exempt Donations
            </h4>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>50% Tax Deduction (80G)</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Your donation directly funds Anti-Hemophilic Factor (AHF) concentrates for poor children in Purvanchal.
              </p>
              <button
                onClick={onOpenDonate}
                className="w-full mt-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
              >
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>Donate via UPI / Bank</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-500">
              Associated with <strong className="text-slate-400">Buddha Hospital Gorakhpur</strong> & <strong className="text-slate-400">BRD Medical College</strong>.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 text-center flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} Hemophilia Society Gorakhpur Chapter. Registered NGO.</p>
          <p className="flex items-center gap-1 text-[11px] text-slate-400">
            <span>Empowering Hemophilia Warriors since 2017</span>
            <span className="text-rose-500">♥</span>
            <span>Purvanchal, UP</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
