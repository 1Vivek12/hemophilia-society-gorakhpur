import React from 'react';
import { Users, ShieldAlert, Award, Activity, Sparkles } from 'lucide-react';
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
    <section className="py-12 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            7 Years of Grassroots Service (2017 - 2024+)
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
            Verified Humanitarian Impact in Purvanchal
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Transforming medical despair into smiles and independent mobility for children in Eastern UP.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((metric) => {
            const Icon = getIcon(metric.icon);
            return (
              <div
                key={metric.id}
                className="bg-gradient-to-b from-slate-50 to-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-rose-300 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-rose-100/80 text-rose-700 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white transition-all duration-200 shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                      {metric.value}
                    </span>
                    <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">
                      {metric.unit}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-800 text-sm mt-1.5 leading-snug">
                    {metric.label}
                  </h3>
                </div>

                <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100 leading-relaxed">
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
