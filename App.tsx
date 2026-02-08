import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Stats from './components/Stats';
import FAQ from './components/FAQ';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ContactPage from './components/ContactPage';
import ServiceDetail from './components/ServiceDetail';

// Definimos el tipo para nuestras vistas/páginas
type PageView = 'home' | 'contact' | 'service-detail';

const App: React.FC = () => {
  // Estado que controla qué "Página" se muestra
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [currentServiceId, setCurrentServiceId] = useState<string>('');

  // Función unificada para navegar
  const navigateTo = (page: PageView, param?: string) => {
    // Solo actualizamos el ID del servicio si vamos a la página de detalle
    if (page === 'service-detail' && param) {
      setCurrentServiceId(param);
    }
    
    setCurrentPage(page);

    // Lógica de scroll
    if (page === 'home' && param && param.startsWith('#')) {
      // Si vamos al home con un ancla (ej: #services), esperamos renderizado y scrolleamos
      setTimeout(() => {
        const element = document.querySelector(param);
        if (element) {
           element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Comportamiento normal: ir al inicio superior
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleServiceClick = (id: string) => {
    navigateTo('service-detail', id);
  };

  // Renderizador de contenido principal
  const renderContent = () => {
    switch (currentPage) {
      case 'contact':
        return <ContactPage />;
      case 'service-detail':
        return (
          <ServiceDetail 
            serviceId={currentServiceId} 
            onBack={() => navigateTo('home', '#services')}
            onBook={() => navigateTo('contact')}
          />
        );
      case 'home':
      default:
        return (
          <div className="animate-fade-in">
            <Hero />
            <About />
            <Services onServiceClick={handleServiceClick} />
            <Stats />
            <FAQ />
            <VideoSection />
            <Testimonials />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar persiste y controla el estado */}
      <Navbar onNavigate={navigateTo} activePage={currentPage} />

      {/* El contenido cambia dinámicamente aquí */}
      <main>
        {renderContent()}
      </main>

      {/* Footer persiste en todas las vistas y recibe la función de navegar */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;