import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, MapPin, Mail, Sparkles } from 'lucide-react';
import { FOOTER_DATA } from '../constants';

type PageType = 'home' | 'contact' | 'service-detail';

interface FooterProps {
  onNavigate?: (page: PageType, param?: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (!onNavigate) return;

    if (href === '#contact') {
      onNavigate('contact');
    } else if (href.startsWith('#')) {
      onNavigate('home', href);
    } else {
      onNavigate('home');
    }
  };

  return (
    <footer className="bg-secondary text-slate-300 py-16 text-sm">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4 p-3 rounded-lg w-fit -ml-3">
                 <div className="bg-[#A7C362] p-2 rounded-lg text-white">
                     <Sparkles size={20} fill="currentColor" />
                  </div>
                  <div className="flex flex-col">
                      <span className="font-bold text-white text-lg leading-none tracking-tight">Sofía Martínez</span>
                      <span className="text-[10px] text-[#A7C362] font-semibold uppercase tracking-widest leading-none mt-1">Odontología</span>
                  </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              {FOOTER_DATA.about}
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="hover:text-[#A7C362] transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Menú</h4>
            <ul className="space-y-3">
              {[
                { name: 'Inicio', href: '#' },
                { name: 'Nosotros', href: '#' }, // Default top
                { name: 'Contacto', href: '#contact' }
              ].map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="hover:text-[#A7C362] transition-colors cursor-pointer"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Tratamientos</h4>
            <ul className="space-y-3">
              {[
                { name: 'Blanqueamiento', href: '#services' },
                { name: 'Diseño de Sonrisa', href: '#services' },
                { name: 'Ortodoncia', href: '#services' },
                { name: 'Limpieza', href: '#services' }
              ].map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="hover:text-[#A7C362] transition-colors cursor-pointer"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contáctanos</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#A7C362] shrink-0" size={18} />
                <span>
                  <strong className="block text-white mb-1">Ubicación</strong>
                  {FOOTER_DATA.location}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-[#A7C362] shrink-0" size={18} />
                <span>
                  <strong className="block text-white mb-1">Agenda tu Valoración</strong>
                  {FOOTER_DATA.phone}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-[#A7C362] shrink-0" size={18} />
                <span>
                  <strong className="block text-white mb-1">Correo</strong>
                  {FOOTER_DATA.email}
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Sofía Martínez Odontología. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;