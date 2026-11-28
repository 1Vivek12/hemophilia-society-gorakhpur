import React, { useState } from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  Heart, 
  PhoneCall, 
  Calculator, 
  ChevronDown, 
  ChevronUp 
} from 'lucide-react';

interface AwarenessPageProps {
  onOpenDonate: () => void;
  emergencyNumber: string;
}

export const AwarenessPage: React.FC<AwarenessPageProps> = ({ onOpenDonate, emergencyNumber }) => {
  // Factor Calculator State
  const [patientWeight, setPatientWeight] = useState<string>('25');
  const [bleedSeverity, setBleedSeverity] = useState<'mild' | 'moderate' | 'major'>('moderate');
  const [hemophiliaType, setHemophiliaType] = useState<'A' | 'B'>('A');

  // Myths vs Facts State
  const [expandedMyth, setExpandedMyth] = useState<number | null>(0);

  const weightNum = parseFloat(patientWeight) || 0;
  const desiredRise = bleedSeverity === 'mild' ? 30 : bleedSeverity === 'moderate' ? 50 : 80;
  const calculatedDose =
    hemophiliaType === 'A'
      ? Math.round(weightNum * desiredRise * 0.5)
      : Math.round(weightNum * desiredRise * 1.0);

  const mythsFacts = [
    {
      myth: "Hemophilia patients bleed faster than normal people.",
      fact: "False. Patients with Hemophilia do not bleed faster; they bleed for a much longer time because their body lacks the clotting proteins (Factor VIII or IX) needed to form a stable fibrin mesh."
    },
    {
      myth: "Hemophilia only involves external cuts and skin wounds.",
      fact: "False. The most dangerous and frequent bleeds are INTERNAL — into weight-bearing joints (knees, ankles, elbows) and deep muscles, causing crippling joint deformity (Hemophilic Arthropathy) if not treated with clotting factor."
    },
    {
      myth: "Aspirin and standard painkiller injections are fine for joint pain.",
      fact: "CRITICAL DANGER: Aspirin, Ibuprofen, and NSAIDs thin the blood further and can trigger fatal gastrointestinal or cerebral bleeds. Also, Intramuscular (IM) injections must NEVER be given because they trigger massive muscle hematomas."
    },
    {
      myth: "Children with Hemophilia must stay in bed and avoid all physical activity.",
      fact: "False. Inactive muscles lead to unstable joints and more frequent bleeds. Supervised, low-impact exercise such as swimming, walking, and specialized physiotherapy strengthens muscles and protects joints."
    },
    {
      myth: "Hemophilia is contagious and can spread from person to person.",
      fact: "False. Hemophilia is an X-linked genetic disorder caused by a mutation in the gene encoding Factor VIII or IX. It is inherited or caused by spontaneous genetic mutation, never contagious."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-14">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-rose-600 bg-rose-100/80 px-3.5 py-1.5 rounded-full border border-rose-200">
            Medical Awareness & Guidelines
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mt-2.5 leading-tight">
            Understanding Hemophilia: Care, Symptoms & First-Aid
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed max-w-xl mx-auto font-normal">
            Essential clinical guidelines for patients, parents, teachers, and healthcare workers in Eastern Uttar Pradesh.
          </p>
        </div>

        {/* 1. What is Hemophilia: A vs B */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <div className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-black text-base shadow-xs shrink-0">
                F-VIII
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-black text-slate-900">Hemophilia A (Classic)</h3>
                <span className="text-xs font-bold text-rose-600">Deficiency of Clotting Factor VIII (80-85% of cases)</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Hemophilia A is the most prevalent bleeding disorder. Due to a deficiency of Factor VIII, the secondary hemostasis coagulation cascade fails, leading to prolonged bleeding into large synovial joints and soft tissues.
            </p>
            <div className="mt-4 p-3 bg-rose-50 rounded-2xl text-xs text-rose-900 border border-rose-100">
              <strong>Standard Treatment:</strong> Recombinant or Plasma-Derived Factor VIII Concentrates (AHF).
            </div>
          </div>

          <div className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-base shadow-xs shrink-0">
                F-IX
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-black text-slate-900">Hemophilia B (Christmas Disease)</h3>
                <span className="text-xs font-bold text-blue-600">Deficiency of Clotting Factor IX (15-20% of cases)</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Hemophilia B is caused by insufficient Factor IX coagulant activity. Clinically identical to Hemophilia A in symptoms, but requires specific Factor IX replacement therapy (Factor VIII will NOT treat Hemophilia B).
            </p>
            <div className="mt-4 p-3 bg-blue-50 rounded-2xl text-xs text-blue-900 border border-blue-100">
              <strong>Standard Treatment:</strong> Highly Purified Factor IX Concentrates.
            </div>
          </div>
        </div>

        {/* 2. Emergency First-Aid: R.I.C.E. Protocol */}
        <div className="bg-gradient-to-br from-rose-950 via-slate-900 to-rose-900 text-white rounded-3xl p-5 sm:p-10 shadow-2xl border border-slate-800">
          <div className="max-w-3xl mb-6 sm:mb-8">
            <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-rose-400 bg-rose-950/80 px-3.5 py-1.5 rounded-full border border-rose-800">
              Gold Standard First-Aid
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight mt-2.5">
              The R.I.C.E. Bleed Protocol (Before & During Factor Infusion)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Apply these 4 vital steps immediately when a joint swell, stiffness, or muscle pain begins.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-700">
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-rose-600 text-white font-black text-base sm:text-lg flex items-center justify-center mb-2.5">
                R
              </span>
              <h4 className="font-display text-sm sm:text-base font-black text-white">REST</h4>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1 leading-relaxed font-normal">
                Immediately immobilize the limb. Stop walking or moving the affected joint.
              </p>
            </div>

            <div className="bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-700">
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-600 text-white font-black text-base sm:text-lg flex items-center justify-center mb-2.5">
                I
              </span>
              <h4 className="font-display text-sm sm:text-base font-black text-white">ICE</h4>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1 leading-relaxed font-normal">
                Apply a wrapped cold compress for 15-20 min. (Never apply direct ice on bare skin).
              </p>
            </div>

            <div className="bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-700">
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-600 text-white font-black text-base sm:text-lg flex items-center justify-center mb-2.5">
                C
              </span>
              <h4 className="font-display text-sm sm:text-base font-black text-white">COMPRESS</h4>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1 leading-relaxed font-normal">
                Apply elastic crepe bandage gently for support. Do not wrap too tight.
              </p>
            </div>

            <div className="bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-700">
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-600 text-white font-black text-base sm:text-lg flex items-center justify-center mb-2.5">
                E
              </span>
              <h4 className="font-display text-sm sm:text-base font-black text-white">ELEVATE</h4>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1 leading-relaxed font-normal">
                Prop up the limb on a pillow above heart level to decrease pressure.
              </p>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 p-3.5 sm:p-4 bg-rose-950/60 rounded-2xl border border-rose-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <p className="text-xs text-rose-200">
                <strong>Crucial Note:</strong> R.I.C.E. is supportive. The ONLY definitive treatment to stop bleeding is <strong>Intravenous Clotting Factor Concentrate (AHF)</strong>. Call our helpline immediately.
              </p>
            </div>
            <a
              href={`tel:${emergencyNumber.replace(/[^0-9+]/g, '')}`}
              className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white text-xs font-black py-2.5 px-4 rounded-xl whitespace-nowrap transition-all flex items-center justify-center gap-1.5 active:scale-95 shrink-0"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Helpline</span>
            </a>
          </div>
        </div>

        {/* 3. Do's and Don'ts for Hemophilia Families */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* DO's */}
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-5 sm:p-8">
            <div className="flex items-center gap-2.5 text-emerald-800 mb-4">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <h3 className="font-display text-lg sm:text-xl font-black">CRITICAL DO's</h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-emerald-950 font-normal">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span><strong>Infuse Factor Immediately:</strong> At the first sign of a "bleed aura" (tingling or warmth in a joint), infuse factor without waiting for visible swelling.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span><strong>Carry Medical Alert Card:</strong> Always keep a Hemophilia Identity Card with patient factor type and emergency doctor contact.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span><strong>Regular Physiotherapy:</strong> Engage in supervised isometric exercises and swimming to maintain strong muscles protecting joints.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span><strong>Paracetamol for Fever:</strong> Use Paracetamol for pain or fever under pediatrician advice.</span>
              </li>
            </ul>
          </div>

          {/* DON'Ts */}
          <div className="bg-rose-50/80 border border-rose-200 rounded-3xl p-5 sm:p-8">
            <div className="flex items-center gap-2.5 text-rose-800 mb-4">
              <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
              <h3 className="font-display text-lg sm:text-xl font-black">DANGEROUS DON'Ts</h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-rose-950 font-normal">
              <li className="flex items-start gap-2">
                <span className="text-rose-600 font-bold">✕</span>
                <span><strong>NO Intramuscular (IM) Injections:</strong> Never allow gluteal or arm IM injections for vaccines or antibiotics. Always demand Subcutaneous or IV under factor cover!</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 font-bold">✕</span>
                <span><strong>NO Aspirin, Brufen or NSAIDs:</strong> These drugs inhibit platelet aggregation and cause fatal internal hemorrhages.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 font-bold">✕</span>
                <span><strong>NO Vigorous Contact Sports:</strong> Avoid martial arts, rugby, or rough contact that causes blunt trauma.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 font-bold">✕</span>
                <span><strong>NO Unsupervised Joint Massages:</strong> Hard bone-setting or forceful massage over bleeding joints exacerbates tissue destruction.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 4. Interactive Factor Requirement Estimator */}
        <div className="bg-white rounded-3xl p-5 sm:p-10 border border-slate-200/90 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-rose-600 mb-1">
                <Calculator className="w-4 h-4" />
                <span>Clinical Dosage Guidance Tool</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-black text-slate-900">
                Clotting Factor Dose Estimator (AHF Units)
              </h3>
              <p className="text-xs text-slate-500 font-normal">
                Formula grounded in World Federation of Hemophilia (WFH) guidelines for acute bleed management.
              </p>
            </div>

            <div className="text-xs text-amber-800 bg-amber-50 p-3 rounded-2xl border border-amber-200 max-w-sm">
              ℹ️ For educational estimation only. Always confirm exact vial dosing with your treating hematologist at Buddha Hospital Gorakhpur.
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center mt-6">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1.5">
                  Hemophilia Diagnosis Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setHemophiliaType('A')}
                    className={`py-2.5 text-xs font-bold rounded-xl border transition-all active:scale-95 ${
                      hemophiliaType === 'A'
                        ? 'bg-rose-600 text-white border-rose-600 shadow-xs font-black'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Hemophilia A (Factor VIII)
                  </button>
                  <button
                    type="button"
                    onClick={() => setHemophiliaType('B')}
                    className={`py-2.5 text-xs font-bold rounded-xl border transition-all active:scale-95 ${
                      hemophiliaType === 'B'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs font-black'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Hemophilia B (Factor IX)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1.5">
                  Patient Body Weight (kg)
                </label>
                <input
                  type="number"
                  min="5"
                  max="120"
                  value={patientWeight}
                  onChange={(e) => setPatientWeight(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase mb-1.5">
                  Bleed Severity & Target Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setBleedSeverity('mild')}
                    className={`py-2 px-1 sm:px-2 text-xs font-bold rounded-xl border transition-all active:scale-95 ${
                      bleedSeverity === 'mild'
                        ? 'bg-slate-900 text-white border-slate-900 font-black'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <div>Mild</div>
                    <div className="text-[10px] opacity-75">Target 30%</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBleedSeverity('moderate')}
                    className={`py-2 px-1 sm:px-2 text-xs font-bold rounded-xl border transition-all active:scale-95 ${
                      bleedSeverity === 'moderate'
                        ? 'bg-rose-600 text-white border-rose-600 font-black'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <div>Joint / Muscle</div>
                    <div className="text-[10px] opacity-75">Target 50%</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBleedSeverity('major')}
                    className={`py-2 px-1 sm:px-2 text-xs font-bold rounded-xl border transition-all active:scale-95 ${
                      bleedSeverity === 'major'
                        ? 'bg-red-700 text-white border-red-700 font-black'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <div>Severe / Surgery</div>
                    <div className="text-[10px] opacity-75">Target 80%</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Calculated Output Result Card */}
            <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 text-white p-5 sm:p-7 rounded-3xl border border-slate-800 text-center shadow-xl">
              <span className="text-[11px] font-black text-rose-400 uppercase tracking-widest block">
                Estimated Factor Requirement
              </span>

              <div className="my-3 sm:my-4">
                <span className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
                  {calculatedDose}
                </span>
                <span className="text-sm font-black text-rose-400 ml-1.5">IU (Units)</span>
              </div>

              <div className="p-3 bg-white/10 rounded-2xl text-xs text-slate-300 space-y-1 text-left font-normal">
                <p><strong>Factor Type:</strong> {hemophiliaType === 'A' ? 'Factor VIII Concentrate' : 'Factor IX Concentrate'}</p>
                <p><strong>Vial Equivalent:</strong> Approx. {Math.ceil(calculatedDose / 500)} vials of 500 IU or {Math.ceil(calculatedDose / 1000)} vials of 1000 IU</p>
                <p><strong>Desired Rise:</strong> {desiredRise}% plasma activity</p>
              </div>

              <button
                onClick={onOpenDonate}
                className="mt-4 w-full bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black text-xs sm:text-sm py-3 px-4 rounded-xl shadow-md shadow-rose-600/30 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Sponsor This Dose (₹{(calculatedDose * 3).toLocaleString('en-IN')})</span>
              </button>
            </div>
          </div>
        </div>

        {/* 5. Myths vs Facts Interactive Section */}
        <div className="bg-white rounded-3xl p-5 sm:p-10 border border-slate-200/90 shadow-md">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-rose-600 bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200/80">
              Debunking Stigma
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2.5">
              Common Myths vs. Medical Facts
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Spreading scientific knowledge to protect Hemophilia children in schools and communities.
            </p>
          </div>

          <div className="space-y-3 max-w-3xl mx-auto">
            {mythsFacts.map((item, idx) => {
              const isOpen = expandedMyth === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/90 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setExpandedMyth(isOpen ? null : idx)}
                    className="w-full p-3.5 sm:p-4 text-left font-black text-xs sm:text-sm text-slate-900 bg-slate-50/80 hover:bg-slate-100 flex items-center justify-between gap-3 transition-colors active:scale-99"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[10px] sm:text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-md font-black uppercase shrink-0">
                        Myth
                      </span>
                      <span className="truncate">{item.myth}</span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4 sm:p-5 bg-white border-t border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2 animate-in fade-in duration-150 font-normal">
                      <div className="flex items-center gap-2 text-emerald-700 font-black text-xs uppercase tracking-wider">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Medical Fact:</span>
                      </div>
                      <p>{item.fact}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
