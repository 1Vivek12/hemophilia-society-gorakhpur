import React from 'react';
import { Heart, Phone, Mail, MapPin, ShieldCheck, HeartHandshake, ExternalLink, ArrowRight } from 'lucide-react';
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
    <footer className="bg-slate-950 text-slate-300 pt-14 pb-24 md:pb-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: About & Trust */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center text-white shadow-md">
                <Heart className="w-5 h-5 fill-white text-white" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white tracking-tight leading-none">
                  Hemophilia Society
                </h3>
                <span className="text-xs text-rose-400 font-semibold tracking-wider uppercase">
                  Gorakhpur Chapter
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Serving Purvanchal for 7 dedicated years (Est. 2017). Dedicated to saving children & adults with bleeding disorders from preventable joint deformity and fatal hemorrhages through free Factor VIII/IX distribution.
            </p>

            <div className="pt-2 border-t border-slate-800 space-y-1 text-xs text-slate-400">
              <p><span className="text-slate-200 font-semibold">Reg No:</span> {safeAbout.registrationNumber}</p>
              <p><span className="text-slate-200 font-semibold">80G Status:</span> {safeAbout.taxExemption80G}</p>
              <p><span className="text-slate-200 font-semibold">Leadership:</span> {safeAbout.generalSecretary} (Gen. Sec.)</p>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  onClick={() => handleNav('home')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400" />
                  <span>Home & Impact Feed</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400" />
                  <span>7-Year History & Story</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('awareness')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400" />
                  <span>Hemophilia Care & R.I.C.E. Guide</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('doctors')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400" />
                  <span>Doctors & Buddha Hospital Team</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('gallery')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400" />
                  <span>Photos & Camp Videos</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('contact')} 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400" />
                  <span>Emergency Helpline & Office</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('admin')} 
                  className="text-rose-400 hover:text-rose-300 transition-colors flex items-center gap-1.5 font-semibold"
                >
                  <ArrowRight className="w-3 h-3 text-rose-400" />
                  <span>Admin CMS Login</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Emergency & Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              24/7 Helpline & Office
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Emergency Bleed Line (24x7):</p>
                  <a href={`tel:${safeContact.emergencyHelpline}`} className="text-rose-400 hover:underline">
                    {safeContact.emergencyHelpline}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Office Address:</p>
                  <p className="text-slate-400">{safeContact.officeAddress}</p>
                  <p className="text-rose-300 text-[11px] mt-0.5">{safeContact.landmark}, {safeContact.cityStateZip}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Email:</p>
                  <a href={`mailto:${safeContact.email}`} className="text-slate-400 hover:underline">
                    {safeContact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Tax Relief & Instant Donation Call */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Tax-Exempt Donations
            </h4>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>50% Tax Deduction (80G)</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Your donation directly funds Anti-Hemophilic Factor (AHF) concentrates for poor children in Purvanchal.
              </p>
              <button
                onClick={onOpenDonate}
                className="w-full mt-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2 px-3 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>Donate via UPI / Bank</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-400">
              Associated with <strong className="text-slate-300">Buddha Hospital Gorakhpur</strong> & <strong className="text-slate-300">BRD Medical College</strong>.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 text-center flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© {new Date().getFullYear()} Hemophilia Society Gorakhpur Chapter. Registered Non-Profit Organization.</p>
          <p className="flex items-center gap-1 text-[11px]">
            <span>Empowering Hemophilia Warriors since 2017</span>
            <span className="text-rose-500">♥</span>
            <span>Purvanchal, Uttar Pradesh</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
