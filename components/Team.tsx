import React from 'react';
import { TEAM_DATA } from '../constants';

const Team: React.FC = () => {
  return (
    <section id="team" className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[#A7C362] font-semibold text-sm mb-2">Conoce a Nuestro Equipo Dental</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Comprometidos con tu Sonrisa
          </h2>
          <p className="text-slate-500 mt-4 text-sm md:text-base">
             Nuestro experimentado equipo dental está aquí para hacer que cada visita sea positiva y personalizada. Con manos suaves y corazones atentos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_DATA.map((member, index) => (
            <div key={index} className="group relative rounded-xl overflow-hidden h-[400px]">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              />
              {/* Nameplate - White box at bottom center */}
              <div className="absolute bottom-4 inset-x-4 bg-white p-4 rounded-lg shadow-sm text-center transition-transform duration-300">
                <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                <p className="text-xs text-[#A7C362] font-medium mt-1 uppercase tracking-wide">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;