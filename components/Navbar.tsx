import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { NAVIGATION_LINKS } from '../constants';
import Button from './Button';

// Definimos los tipos de páginas disponibles
type PageType = 'home' | 'contact' | 'service-detail';

interface NavbarProps {
  onNavigate?: (page: PageType, param?: string) => void;
  activePage?: PageType;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage = 'home' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efecto para detectar scroll y añadir fondo al navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    
    if (onNavigate) {
      if (href === '#contact') {
        onNavigate('contact');
      } else if (href === '#' || href.startsWith('#')) {
        onNavigate('home');
        if (href !== '#') {
          setTimeout(() => {
            const element = document.querySelector(href);
            if (element) {
               element.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }
      }
    }
    setIsOpen(false);
  };

  return (
    <>
      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}> 
        <nav className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" onClick={(e) => handleNavigation(e, '#')} className="flex items-center gap-2 relative z-50 group">
              <div className="bg-[#A7C362] p-2 rounded-lg text-white group-hover:bg-[#8ca648] transition-colors">
                 <Sparkles size={22} fill="currentColor" className="text-white" />
              </div>
              <div className="flex flex-col">
                  <span className="font-bold text-slate-800 text-lg leading-none tracking-tight">Sofía Martínez</span>
                  <span className="text-[10px] text-[#A7C362] font-semibold uppercase tracking-widest leading-none mt-1">Odontología</span>
              </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10 absolute left-1/2 transform -translate-x-1/2">
            {NAVIGATION_LINKS.map((link) => {
               let isActive = false;
               if (activePage === 'contact' && link.href === '#contact') isActive = true;
               if (activePage === 'home' && link.href === '#') isActive = true;

               return (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={(e) => handleNavigation(e, link.href)}
                    className={`text-sm font-medium transition-colors uppercase tracking-wide ${
                      isActive 
                        ? 'text-[#A7C362] font-bold' 
                        : 'text-slate-600 hover:text-[#A7C362]'
                    }`}
                  >
                    {link.name}
                  </a>
               );
            })}
          </div>

          {/* Right Side - Button */}
          <div className="hidden lg:block">
              <Button onClick={(e) => handleNavigation(e as any, '#contact')} className="px-6 py-3 text-sm">
                {activePage === 'contact' ? 'Agendar Ahora' : 'Reservar Cita'}
              </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-slate-800 relative z-50 p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out lg:hidden pt-24 px-6 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col gap-6 text-center">
          {NAVIGATION_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavigation(e, link.href)}
              className="text-2xl font-semibold text-slate-800 hover:text-[#A7C362] py-2 border-b border-gray-50"
            >
              {link.name}
            </a>
          ))}
          <div className="mt-8">
            <Button className="w-full justify-center" onClick={(e) => handleNavigation(e as any, '#contact')}>
              Reservar Cita
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;