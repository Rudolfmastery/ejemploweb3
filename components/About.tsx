import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ABOUT_DATA } from '../constants';
import Button from './Button';

const About: React.FC = () => {
  return (
    <section className="py-16 lg:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Images Grid - 4 Images */}
          <div className="relative order-2 lg:order-1">
            <div className="flex gap-3 md:gap-6">
                {/* Column 1 */}
                <div className="flex flex-col gap-3 md:gap-6 w-1/2">
                     <img 
                        src="https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGRlbnRpc3RhfGVufDB8fDB8fHwy" 
                        alt="Paciente sonriendo" 
                        className="rounded-xl md:rounded-2xl shadow-lg w-full h-32 md:h-64 object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                    <img 
                        src="https://images.unsplash.com/photo-1728342057953-94bfad8f0e7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGRlbnRpc3RhfGVufDB8fDB8fHwy" 
                        alt="Consultorio dental" 
                        className="rounded-xl md:rounded-2xl shadow-lg w-full h-32 md:h-64 object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                </div>
                {/* Column 2 - Offset down for staggered grid look */}
                <div className="flex flex-col gap-3 md:gap-6 w-1/2 pt-6 md:pt-12">
                     <img 
                        src="https://images.unsplash.com/photo-1659989693409-5adc97274bed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fGRlbnRpc3RhfGVufDB8fDB8fHwy" 
                        alt="Tratamiento dental" 
                        className="rounded-xl md:rounded-2xl shadow-lg w-full h-32 md:h-64 object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                    <img 
                        src="https://images.unsplash.com/photo-1667133295311-e6911e6e22db?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fGRlbnRpc3RhfGVufDB8fDB8fHwy" 
                        alt="Herramientas dentales" 
                        className="rounded-xl md:rounded-2xl shadow-lg w-full h-32 md:h-64 object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                </div>
            </div>
            {/* Decoration */}
            <div className="absolute -z-10 -top-6 -left-6 md:-top-10 md:-left-10 w-24 h-24 md:w-40 md:h-40 bg-primary-50 rounded-full blur-2xl"></div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <span className="text-primary-600 font-semibold tracking-wide uppercase text-xs md:text-sm">
              {ABOUT_DATA.sectionTitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-snug">
              {ABOUT_DATA.headline}
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              {ABOUT_DATA.description}
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4">
              {ABOUT_DATA.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary-600 shrink-0" size={18} />
                  <span className="text-slate-800 font-medium text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 md:pt-4">
                <Button>Reservar Cita</Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;