import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const VideoSection: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative subtle pattern background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-40"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Modern Header Layout */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[#A7C362] font-bold tracking-wider uppercase text-sm mb-3 block">
              Espacios Exclusivos
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1]">
              Instalaciones de <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A7C362] to-[#6e8535]">Primer Nivel</span>
            </h2>
          </div>
          <p className="text-slate-500 text-lg leading-relaxed max-w-md mb-2">
             Hemos simplificado tu visita. Tecnología moderna en un ambiente relajado y seguro diseñado para ti.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[600px]">
            
            {/* Main Large Card */}
            <div className="md:col-span-2 group relative rounded-[2rem] overflow-hidden shadow-xl h-[400px] md:h-full cursor-pointer">
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
                alt="Consultorios Modernos" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-20">
                 <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-white font-bold text-2xl md:text-3xl mb-3">Consultorios Modernos</h3>
                      <p className="text-slate-200 text-base md:text-lg max-w-md">Espacios amplios y luminosos diseñados para tu tranquilidad y máximo confort durante el tratamiento.</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white group-hover:bg-[#A7C362] group-hover:text-white transition-all duration-300">
                      <ArrowUpRight size={24} />
                    </div>
                 </div>
              </div>
            </div>

            {/* Right Column Stack */}
            <div className="flex flex-col gap-6 h-full">
                
                {/* Secondary Card 1 */}
                <div className="flex-1 group relative rounded-[2rem] overflow-hidden shadow-xl min-h-[250px] cursor-pointer">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1584555613497-9ecf9dd06f68?auto=format&fit=crop&q=80&w=800" 
                    alt="Tecnología Avanzada" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20">
                     <h3 className="text-white font-bold text-xl mb-1">Tecnología Avanzada</h3>
                     <p className="text-slate-200 text-sm">Equipos de última generación para diagnósticos precisos.</p>
                  </div>
                </div>

                {/* Secondary Card 2 */}
                <div className="flex-1 group relative rounded-[2rem] overflow-hidden shadow-xl min-h-[250px] cursor-pointer">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
                    alt="Ambiente Relajante" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20">
                     <h3 className="text-white font-bold text-xl mb-1">Ambiente Relajante</h3>
                     <p className="text-slate-200 text-sm">Una atmósfera tranquila que transforma tu experiencia.</p>
                  </div>
                </div>

            </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;