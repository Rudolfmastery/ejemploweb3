import React from 'react';
import { SERVICE_DETAILS } from '../constants';
import Button from './Button';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

interface ServiceDetailProps {
  serviceId: string;
  onBack: () => void;
  onBook: () => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ serviceId, onBack, onBook }) => {
  const service = SERVICE_DETAILS[serviceId];

  if (!service) {
    return <div className="pt-32 text-center">Servicio no encontrado</div>;
  }

  return (
    <div className="pt-24 lg:pt-32 pb-20 bg-white min-h-screen animate-fade-in">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Back Link */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-[#A7C362] mb-8 font-medium transition-colors"
        >
          <ArrowLeft size={20} />
          Volver a Servicios
        </button>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <span className="text-[#A7C362] font-semibold tracking-wide uppercase text-sm">
              {service.subtitle}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
              {service.title}
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed">
              {service.content}
            </p>

            <div className="py-6">
              <h3 className="font-bold text-slate-900 mb-4 text-lg">Beneficios Principales</h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit: string, index: number) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="bg-primary-50 p-1 rounded-full text-[#A7C362]">
                      <CheckCircle2 size={18} />
                    </div>
                    <span className="text-slate-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button onClick={onBook} className="w-full md:w-auto">
              Agendar Cita Ahora
            </Button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute top-0 right-0 w-[100%] h-[100%] bg-primary-50 rounded-[3rem] -z-10 translate-x-4 -translate-y-4"></div>
            <img 
              src={service.image} 
              alt={service.title} 
              className="w-full h-[400px] md:h-[500px] object-cover rounded-[2.5rem] shadow-xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;