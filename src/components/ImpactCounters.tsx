import React from 'react';
import { Users, ShieldAlert, Award, Activity, Sparkles, Heart } from 'lucide-react';
import { ImpactMetric } from '../types';

interface ImpactCountersProps {
  metrics: ImpactMetric[];
}

export const ImpactCounters: React.FC<ImpactCountersProps> = ({ metrics }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return Users;
      case 'ShieldAlert':
        return ShieldAlert;
      case 'Award':
        return Award;
      case 'Activity':
        return Activity;
      default:
        return Sparkles;
    }
  };

  return (
    <section className="py-10 sm:py-16 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-rose-600 bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200/80">
            7 Years of Grassroots Service (2017 - 2024+)
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mt-2.5">
            Verified Humanitarian Impact in Purvanchal
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5 max-w-lg mx-auto">
            Transforming medical despair into smiles and independent mobility for children in Eastern UP.
          </p>
        </div>

        {/* Responsive Grid: 2 columns on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {metrics.map((metric) => {
            const Icon = getIcon(metric.icon);
            return (
              <div
                key={metric.id}
                className="bg-gradient-to-b from-slate-50/80 to-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-rose-100/80 text-rose-700 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-105 group-hover:bg-gradient-to-tr group-hover:from-rose-600 group-hover:to-red-600 group-hover:text-white transition-all duration-300 shadow-xs">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>

                  <div className="flex items-baseline gap-1 sm:gap-1.5 flex-wrap">
                    <span className="font-display text-2xl xs:text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                      {metric.value}
                    </span>
                    <span className="text-[10px] sm:text-xs font-black text-rose-600 uppercase tracking-wider">
                      {metric.unit}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-slate-800 text-xs sm:text-sm mt-1 sm:mt-1.5 leading-snug">
                    {metric.label}
                  </h3>
                </div>

                <p className="text-[11px] sm:text-xs text-slate-500 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-slate-100 leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {metric.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
