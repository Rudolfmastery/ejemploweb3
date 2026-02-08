import React from 'react';
import { Star, Clock, Phone } from 'lucide-react';
import { HERO_DATA } from '../constants';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 pb-10 lg:pt-48 overflow-hidden bg-[#F0F4F8]"> 
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center relative">
          
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 max-w-xl pb-8 lg:pb-32 text-center lg:text-left mx-auto lg:mx-0">
            <p className="text-[#A7C362] font-semibold text-base lg:text-lg tracking-wide">
              {HERO_DATA.tagline}
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.15]">
              {HERO_DATA.headline}
            </h1>
            
            <p className="text-base md:text-lg text-slate-500 leading-relaxed max-w-lg font-medium mx-auto lg:mx-0">
              {HERO_DATA.description}
            </p>
            
            <div className="pt-2 lg:pt-4">
              <Button>Reservar Cita</Button>
            </div>

            <div className="w-full border-t border-gray-300 my-6 lg:my-8"></div>

            {/* Google Rating */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <div className="font-bold text-slate-900 text-sm md:text-base">Google Rating</div>
              <div className="font-bold text-yellow-500 text-sm md:text-base">{HERO_DATA.rating}</div>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="md:w-[18px]" fill="currentColor" />
                ))}
              </div>
              <div className="text-slate-500 text-xs md:text-sm">
                {HERO_DATA.reviews}
              </div>
            </div>
          </div>

          {/* Right Content / Image */}
          <div className="relative self-end mt-8 lg:mt-0 lg:-mb-0">
            {/* Green Abstract Background Shape - Kept as accent but less intrusive */}
            <div className="absolute top-0 right-0 w-[110%] h-[110%] bg-[#e8f2db] rounded-tl-[60px] lg:rounded-tl-[100px] rounded-bl-[40px] -z-10 -translate-y-10 lg:-translate-y-20 translate-x-10 lg:translate-x-20"></div>
            
            {/* Main Image */}
            <div className="relative z-10 px-4 md:px-0">
              <img 
                src="https://demo.bravisthemes.com/dentia/wp-content/uploads/2025/08/c1.png" 
                alt="Doctora" 
                className="w-full h-auto object-cover rounded-t-[2rem] lg:rounded-t-[4rem] shadow-xl lg:shadow-none" 
              />
            </div>

            {/* Floating Card 1: Opening Hours */}
            <div className="relative mt-4 mx-4 md:mx-0 lg:absolute lg:top-[40%] lg:-right-16 lg:mt-0 lg:transform lg:-translate-y-1/2 bg-[#0F172A] text-white p-6 lg:p-8 rounded-2xl shadow-xl z-20 min-w-0 lg:min-w-[300px]">
              <div className="flex items-center gap-4 lg:gap-5">
                <div className="bg-white/10 p-3 lg:p-4 rounded-full shrink-0">
                    <Clock className="text-white w-6 h-6 lg:w-8 lg:h-8" />
                </div>
                <div>
                  <p className="font-bold text-base lg:text-lg">Horario de Atención</p>
                  <p className="text-xs lg:text-sm text-slate-300 mt-1">Lun a Sáb 08:00 - 18:00</p>
                </div>
              </div>
            </div>

             {/* Floating Card 2: Contact */}
             <div className="relative mt-4 mx-4 md:mx-0 lg:absolute lg:bottom-20 lg:-left-20 lg:mt-0 bg-white p-6 lg:p-8 rounded-2xl shadow-xl z-20 flex items-center gap-4 lg:gap-5 min-w-0 lg:min-w-[340px]">
                <div className="bg-primary-50 text-[#A7C362] p-3 lg:p-4 rounded-full">
                    <Phone fill="currentColor" className="text-[#A7C362] w-6 h-6 lg:w-8 lg:h-8" />
                </div>
                <div>
                    <p className="text-sm lg:text-base font-bold text-slate-900">¿Necesitas Ayuda?</p>
                    <p className="text-base lg:text-lg font-bold text-[#A7C362] mt-1">+57 324 2910840</p>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;