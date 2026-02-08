import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import Button from './Button';

const BLOG_POSTS = [
  {
    title: "5 Consejos para una Sonrisa Perfecta",
    excerpt: "Descubre los secretos que los dentistas recomiendan para mantener tus dientes brillantes y saludables todos los días.",
    date: "12 Oct, 2024",
    author: "Dr. Sarah Bennett",
    image: "https://picsum.photos/seed/dental1/800/600"
  },
  {
    title: "¿Miedo al Dentista? Lee Esto",
    excerpt: "Superar la ansiedad dental es posible. Te contamos cómo nuestra clínica hace que tu visita sea relajante y sin dolor.",
    date: "05 Oct, 2024",
    author: "Dr. Michael Reyes",
    image: "https://picsum.photos/seed/dental2/800/600"
  },
  {
    title: "La Importancia del Hilo Dental",
    excerpt: "El cepillado no es suficiente. Aprende por qué el hilo dental es crucial para prevenir enfermedades de las encías.",
    date: "28 Sep, 2024",
    author: "Dr. James Carter",
    image: "https://picsum.photos/seed/dental3/800/600"
  }
];

const BlogPage: React.FC = () => {
  return (
    <div className="pt-24 lg:pt-32 pb-20 bg-white min-h-screen animate-fade-in">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-10 lg:mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Nuestro Blog</h1>
          <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
            Noticias, consejos y actualizaciones de nuestro equipo de expertos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {BLOG_POSTS.map((post, index) => (
            <div key={index} className="group rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-3 group-hover:text-[#4A7CD2] transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <button className="text-[#4A7CD2] font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Leer Más <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 lg:mt-16 text-center">
             <Button variant="outline">Cargar Más Artículos</Button>
        </div>

      </div>
    </div>
  );
};

export default BlogPage;