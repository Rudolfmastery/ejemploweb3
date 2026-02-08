import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">
            Testimonios
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            Nuestros Clientes Felices
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Únete a miles de pacientes felices que confían en nosotros para sus sonrisas. Tu experiencia dental perfecta comienza aquí.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 relative">
              <Quote className="text-primary-200 absolute top-6 left-6" size={40} />
              
              <div className="relative z-10 pt-8">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary-100"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">{review.role}</span>
                  </div>
                </div>
                <p className="text-slate-600 italic leading-relaxed">
                  "{review.text}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;