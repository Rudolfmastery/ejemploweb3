import React from 'react';
import { STATS_DATA } from '../constants';

const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS_DATA.map((stat, index) => (
            <div key={index} className="space-y-2">
              <h3 className="text-4xl font-bold text-slate-900">{stat.value}</h3>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;