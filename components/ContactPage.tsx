import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import Button from './Button';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-20 bg-slate-50 min-h-screen animate-fade-in">
      
      {/* Page Header */}
      <div className="container mx-auto px-4 md:px-8 mb-10 lg:mb-16 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">¡Agenda tu Valoración!</h1>
        <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
          Estamos listos para atenderte en Medellín. Escríbenos y transforma tu sonrisa.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-4 lg:space-y-6">
            
            {/* Address */}
            <div className="bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary-50 rounded-full flex items-center justify-center text-[#A7C362] mb-4">
                <MapPin size={20} className="lg:w-6 lg:h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Ubicación</h3>
              <p className="text-sm lg:text-base text-slate-500">Medellín, Colombia</p>
            </div>

            {/* Phone & Email */}
            <div className="bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary-50 rounded-full flex items-center justify-center text-[#A7C362] mb-4">
                <Phone size={20} className="lg:w-6 lg:h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Contacto Directo</h3>
              <p className="text-sm lg:text-base text-slate-500 mb-1">+57 324 2910840</p>
              <p className="text-sm lg:text-base text-slate-500 break-words">contacto@sofiamartinez.com</p>
            </div>

            {/* Hours */}
            <div className="bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary-50 rounded-full flex items-center justify-center text-[#A7C362] mb-4">
                <Clock size={20} className="lg:w-6 lg:h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Horario</h3>
              <p className="text-sm lg:text-base text-slate-500">Lunes - Sábado: 8am - 6pm</p>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 md:p-12 rounded-2xl md:rounded-3xl shadow-lg border border-slate-100 h-full">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 lg:mb-8">Envíanos un Mensaje</h2>
              
              <form className="space-y-4 lg:space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Nombre Completo</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 lg:py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#A7C362] focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Teléfono</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 lg:py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#A7C362] focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                      placeholder="+57..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Correo Electrónico</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 lg:py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#A7C362] focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                    placeholder="tucorreo@ejemplo.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Mensaje</label>
                  <textarea 
                    rows={5}
                    className="w-full px-4 py-3 lg:py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#A7C362] focus:ring-2 focus:ring-primary-200 outline-none transition-all resize-none"
                    placeholder="¿Cómo podemos ayudarte con tu sonrisa?"
                  ></textarea>
                </div>

                <Button className="w-full md:w-auto flex items-center justify-center gap-2">
                  <Send size={18} />
                  Enviar Mensaje
                </Button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;