import { Stethoscope, Sparkles, Smile, Ruler, CheckCircle2 } from 'lucide-react';

export const NAVIGATION_LINKS = [
  { name: 'Inicio', href: '#' },
  { name: 'Servicios', href: '#services' },
  { name: 'Contacto', href: '#contact' },
];

export const HERO_DATA = {
  tagline: "Blanqueamiento Dental en Medellín",
  headline: "La sonrisa que mereces, más blanca, natural y segura",
  description: "En Sofía Martínez Odontología te ayudamos a lograr una sonrisa más blanca, radiante y saludable con nuestro tratamiento profesional de blanqueamiento dental en Medellín.",
  rating: 5.0,
  reviews: "Pacientes 100% Satisfechos"
};

export const ABOUT_DATA = {
  sectionTitle: "Sofía Martínez Odontología",
  headline: "Nos enfocamos en la satisfacción de nuestros pacientes",
  description: "Sabemos lo importante que es tu sonrisa para ti, permítenos cuidarla como se merece. En nuestro consultorio combinamos experiencia, atención personalizada y tecnología de última generación para garantizar resultados que superan tus expectativas.",
  features: [
    "Atención personalizada",
    "Tecnología de vanguardia",
    "Resultados naturales",
    "Procedimientos seguros"
  ]
};

// Updated services list
export const SERVICES_DATA = [
  {
    id: 'blanqueamiento',
    title: "Blanqueamiento Dental",
    description: "La sonrisa que mereces, más blanca, natural y segura con técnicas avanzadas.",
    icon: Sparkles
  },
  {
    id: 'limpieza',
    title: "Limpieza Profunda",
    description: "Higiene oral completa para prevenir enfermedades y mantener tus dientes sanos.",
    icon: Stethoscope
  },
  {
    id: 'diseno',
    title: "Diseño de Sonrisa",
    description: "Mejora la armonía de tu rostro con tratamientos estéticos personalizados.",
    icon: Smile
  },
  {
    id: 'ortodoncia',
    title: "Ortodoncia",
    description: "Alineación dental para mejorar la función y estética de tu boca.",
    icon: Ruler
  }
];

// Detailed content from the prompt
export const SERVICE_DETAILS: Record<string, any> = {
  'blanqueamiento': {
    title: "Tipos de Blanqueamiento Dental",
    subtitle: "Medellín",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1000",
    content: `
      Ofrecemos tres tipos de blanqueamiento adaptados a tus necesidades:
      
      1. Blanqueamiento LED (Consultorio): Resultados visibles en 1 hora. Ideal para cambios rápidos. Aplicamos barrera protectora en encías para total seguridad.
      
      2. Blanqueamiento con Cubetas (Casa): Uso de cubetas personalizadas con gel blanqueador (10%, 16% o 22%). Aclaramiento gradual con mayor estabilidad del color en el tiempo.
      
      3. Blanqueamiento Combinado: La mejor opción. Combina sesiones en consultorio con refuerzo en casa para resultados espectaculares y duraderos.
    `,
    benefits: [
      "Aclara varios tonos tus dientes",
      "Mejora tu apariencia y seguridad",
      "Resultados naturales y duraderos",
      "Supervisado por profesionales"
    ]
  },
  'limpieza': {
    title: "Limpieza Dental Profesional",
    subtitle: "Prevención y Salud",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000",
    content: "Eliminamos la placa bacteriana y el sarro que el cepillado normal no puede alcanzar. Una limpieza regular es vital para prevenir la gingivitis y mantener un aliento fresco.",
    benefits: [
      "Eliminación de manchas superficiales",
      "Prevención de caries",
      "Mejora la salud de las encías",
      "Aliento fresco"
    ]
  },
  'diseno': {
    title: "Diseño de Sonrisa",
    subtitle: "Estética Dental",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=1000",
    content: "Analizamos tu rostro y tus dientes para crear una sonrisa armoniosa y natural. Utilizamos carillas de alta estética y tecnología digital para planificar tu nueva imagen.",
    benefits: [
      "Sonrisa simétrica",
      "Aspecto natural",
      "Materiales de alta durabilidad",
      "Aumento de confianza"
    ]
  },
  'ortodoncia': {
    title: "Ortodoncia y Alineación",
    subtitle: "Funcionalidad y Estética",
    image: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&q=80&w=1000",
    content: "Corregimos la posición de tus dientes no solo para que se vean bien, sino para que funcionen correctamente, evitando desgastes y problemas articulares.",
    benefits: [
      "Mejor mordida",
      "Facilita la higiene dental",
      "Dientes alineados",
      "Opciones estéticas disponibles"
    ]
  }
};

export const TEAM_DATA = [
  {
    name: "Dra. Sofía Martínez",
    role: "Directora Clínica",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800"
  },
   {
    name: "Dr. Camilo Torres",
    role: "Rehabilitación Oral",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Dra. Ana López",
    role: "Ortodoncia",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Dra. María Pérez",
    role: "Estética Dental",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800"
  }
];

export const STATS_DATA = [
  { value: "+2000", label: "Sonrisas Renovadas" },
  { value: "100%", label: "Satisfacción" },
  { value: "10+", label: "Años de Experiencia" },
  { value: "5/5", label: "Calificación" }
];

export const FAQ_DATA = [
  {
    question: "¿Cuánto dura el efecto del blanqueamiento?",
    answer: "La duración del resultado depende de tus hábitos. En promedio, el efecto puede durar entre 6 meses a 2 años. Recomendamos evitar el exceso de café, vino tinto y cigarrillo, y realizar limpiezas dentales regulares."
  },
  {
    question: "¿Cada cuánto puedo realizarme un blanqueamiento dental?",
    answer: "Solo en caso de ser necesario se recomienda realizar retoques cada año, pero no realizar el tratamiento completo. Recuerda que siempre debe estar supervisado por un profesional."
  },
  {
    question: "¿Es seguro el blanqueamiento dental?",
    answer: "Sí. El blanqueamiento dental profesional realizado bajo supervisión es completamente seguro. Evita métodos caseros sin respaldo clínico, ya que pueden dañar tu esmalte y causar sensibilidad."
  },
  {
    question: "¿El tratamiento causa dolor?",
    answer: "Puede existir sensibilidad temporal durante o después del tratamiento, pero utilizamos barreras protectoras y geles con agentes desensibilizantes para minimizar cualquier molestia."
  }
];

export const TESTIMONIALS_DATA = [
  {
    name: "Camila R.",
    role: "Paciente",
    text: "Me realicé el blanqueamiento combinado y el cambio fue increíble. La Dra. Sofía es muy profesional y me explicó todo el proceso.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Andrés M.",
    role: "Paciente",
    text: "Excelente servicio en Medellín. Mis dientes quedaron blancos pero muy naturales, justo lo que quería.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Sofia V.",
    role: "Paciente",
    text: "Tenía miedo de la sensibilidad, pero el cuidado que tienen es excelente. Súper recomendados.",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

export const FOOTER_DATA = {
  about: "En Sofía Martínez Odontología nos dedicamos a crear sonrisas saludables y estéticas en Medellín. Tu confianza y seguridad son nuestra prioridad.",
  location: "Medellín, Colombia",
  phone: "+57 324 2910840",
  email: "contacto@sofiamartinez.com"
};