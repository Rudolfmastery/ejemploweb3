import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Header - Left Side */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 mb-8 lg:mb-0">
            <span className="text-[#A7C362] font-semibold text-sm block mb-2 uppercase tracking-wide">
              Todo lo que necesitas saber
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-4 lg:mb-0">
              Preguntas Frecuentes
            </h2>
            <p className="text-slate-500 mt-4 text-sm md:text-base lg:hidden">
              Resolvemos tus dudas más comunes sobre nuestros tratamientos y servicios.
            </p>
          </div>

          {/* Accordion - Right Side */}
          <div className="lg:col-span-8 divide-y divide-gray-100 border-t border-b border-gray-100">
            {FAQ_DATA.map((item, index) => (
              <div key={index} className="py-4">
                <button
                  className="w-full flex justify-between items-start text-left py-2 group gap-4"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className={`font-bold text-base md:text-lg transition-colors leading-snug ${openIndex === index ? 'text-[#A7C362]' : 'text-slate-800 group-hover:text-[#A7C362]'}`}>
                    {item.question}
                  </span>
                  <ChevronDown 
                    className={`transition-transform duration-300 text-slate-400 shrink-0 mt-1 ${openIndex === index ? 'rotate-180 text-[#A7C362]' : ''}`} 
                    size={20}
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100 pt-3 pb-2' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;