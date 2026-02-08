import React from 'react';
import { SERVICES_DATA } from '../constants';
import { Plus } from 'lucide-react';

interface ServicesProps {
  onServiceClick?: (id: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onServiceClick }) => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#A7C362] font-semibold tracking-wide uppercase text-sm">
            Nuestros Tratamientos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
            Servicios Especializados
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <div 
              key={index} 
              onClick={() => onServiceClick && onServiceClick(service.id)}
              className="flex flex-col items-start group cursor-pointer p-6 rounded-2xl hover:bg-slate-50 transition-colors duration-300"
            >
              {/* Icon */}
              <div className="mb-6 text-[#A7C362]">
                 {/* Using a larger stroke width for a 'line icon' feel */}
                <service.icon size={48} strokeWidth={1.5} />
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-3">{service.title}</h3>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                {service.description}
              </p>
              
              {/* The + Button */}
              <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 group-hover:border-[#A7C362] group-hover:bg-[#A7C362] group-hover:text-white transition-all duration-300">
                    <Plus size={16} />
                  </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;