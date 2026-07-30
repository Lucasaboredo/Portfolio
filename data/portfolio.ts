export type ProjectImage = {
  src: string;
  alt: string;
  label: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type CommercialProject = {
  id: string;
  name: string;
  type: string;
  status: string;
  summary: string;
  context: string;
  problem: string;
  solution: string;
  participation: string;
  stack: string[];
  images: ProjectImage[];
  links: ProjectLink[];
  detailLabel: string;
};

export const profile = {
  name: "Luca Saboredo",
  title: "Analista en Sistemas",
  role: "Frontend / Full Stack Developer",
  location: "Entre Ríos, Argentina",
  email: "lucandresaboredo@gmail.com",
  whatsapp: "https://wa.me/5493447497062",
  github: "https://github.com/lucasaboredo",
  introduction:
    "Desarrollo aplicaciones web, ecommerce, paneles administrativos y soluciones integradas con APIs, bases de datos, autenticación y servicios externos.",
  about:
    "Soy Analista en Sistemas y estudiante avanzado de la Licenciatura en Sistemas de Información en UADER. Me dedico al desarrollo frontend y full stack, trabajando en ecommerce, plataformas inmobiliarias, paneles administrativos, APIs y herramientas de seguridad.",
  aboutContinuation:
    "Disfruto transformar problemas reales en productos claros y funcionales. Me interesa participar en todo el proceso: entender la necesidad, diseñar el flujo, desarrollar la solución, conectarla con datos y servicios, publicarla y seguir mejorándola a partir del uso real.",
} as const;

export const heroImages: ProjectImage[] = [
  {
    src: "/projects/andrea-propiedades.png",
    alt: "Catálogo público de propiedades de Andrea Duré Inmobiliaria",
    label: "Andrea Duré · catálogo",
  },
  {
    src: "/projects/xeneize-publico.png",
    alt: "Tienda pública de Xeneize Regalería",
    label: "Xeneize · tienda pública",
  },
  {
    src: "/projects/uruguai.png",
    alt: "Sitio institucional público de Yerba Mate Uruguai",
    label: "Uruguai · sitio institucional",
  },
];

export const capabilities = ["Interfaz", "Datos", "Seguridad", "Integraciones"] as const;

export const commercialProjects: CommercialProject[] = [
  {
    id: "andrea-dure",
    name: "Andrea Duré Inmobiliaria",
    type: "Plataforma web inmobiliaria",
    status: "Comercial publicado",
    summary:
      "Sitio público, catálogo de propiedades y gestión administrativa dentro de una aplicación unificada.",
    context:
      "Una plataforma para una inmobiliaria real, orientada a presentar propiedades y administrar el contenido interno.",
    problem:
      "Evolucionar una arquitectura con servicios separados y ofrecer una experiencia clara para clientes y administración.",
    solution:
      "Unificación con Next.js del sitio público, el panel administrativo y las APIs, con catálogo, filtros y gestión de propiedades.",
    participation:
      "Desarrollo full stack, migración de arquitectura, flujos administrativos, autenticación, APIs privadas, datos e imágenes.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Neon", "TypeORM", "Cloudinary"],
    images: [
      {
        src: "/projects/andrea-dure.png",
        alt: "Página de inicio publicada de Andrea Duré Inmobiliaria",
        label: "Sitio público",
      },
    ],
    links: [
      { label: "Ver sitio", href: "https://andreadure.com" },
      { label: "Ver repositorio", href: "https://github.com/lucasaboredo/InmobiliariaPrueba" },
    ],
    detailLabel: "Ver decisiones técnicas",
  },
  {
    id: "xeneize",
    name: "Xeneize Regalería",
    type: "Ecommerce",
    status: "Comercial publicado",
    summary:
      "Tienda online con catálogo, carrito, pagos y un panel para gestionar productos, banners y pedidos.",
    context:
      "Una tienda pública conectada con la operación interna de un negocio real.",
    problem:
      "Integrar catálogo, compra, pagos y estados posteriores a la venta en una misma experiencia.",
    solution:
      "Ecommerce con Supabase, Mercado Pago, eventos en tiempo real y administración integrada.",
    participation:
      "Desarrollo del catálogo, carrito, checkout, pedidos, pagos, panel administrativo y políticas de acceso.",
    stack: ["React", "Vite", "Supabase", "PostgreSQL", "Mercado Pago", "Cloudinary"],
    images: [
      {
        src: "/projects/xeneize-publico.png",
        alt: "Tienda pública publicada de Xeneize Regalería",
        label: "Tienda pública",
      },
      {
        src: "/projects/xeneize-admin.png",
        alt: "Acceso al panel administrativo de Xeneize Regalería",
        label: "Acceso al panel",
      },
    ],
    links: [{ label: "Ver sitio", href: "https://xeneizeregaleria.com.ar" }],
    detailLabel: "Ver flujo de compra",
  },
  {
    id: "uruguai",
    name: "Uruguai",
    type: "Sitio institucional",
    status: "Comercial publicado",
    summary:
      "Identidad digital, formularios y analítica para comunicar la marca y captar potenciales distribuidores.",
    context:
      "Sitio institucional para la marca Uruguai, con contenido de marca y una landing para distribuidores.",
    problem:
      "Trasladar la identidad de la marca a una experiencia web clara, responsive y orientada al contacto.",
    solution:
      "Aplicación web personalizada con contenido institucional, formularios, analítica y despliegue en Hostinger.",
    participation:
      "Diseño institucional, desarrollo, adaptación mobile, formularios, analítica, despliegue y configuración de dominio.",
    stack: ["React", "Vite", "Node.js", "GA4", "Google Tag Manager", "Hostinger"],
    images: [
      {
        src: "/projects/uruguai.png",
        alt: "Página de inicio publicada de Yerba Mate Uruguai",
        label: "Sitio institucional",
      },
    ],
    links: [{ label: "Ver sitio", href: "https://yerbamateuruguai.com/" }],
    detailLabel: "Ver implementación",
  },
];

export const education = {
  title: "Licenciatura en Sistemas de Información",
  institution: "Universidad Autónoma de Entre Ríos · Facultad de Ciencia y Tecnología",
  period: "2023–2027",
  status: "Estudiante avanzado · título intermedio: Analista en Sistemas",
  topics: [
    "Ingeniería de software",
    "Bases de datos",
    "Arquitectura y sistemas distribuidos",
    "Desarrollo web y UX/UI",
  ],
} as const;

export const certifications = [
  {
    name: "Junior Cybersecurity Analyst Career Path",
    institution: "Cisco Networking Academy",
    year: "2025",
    description:
      "Fundamentos de ciberseguridad, análisis de amenazas, redes, seguridad defensiva y respuesta inicial ante incidentes.",
  },
  {
    name: "Inteligencia Artificial y Productividad",
    institution: "Santander Open Academy / Google",
    year: "2024",
    description:
      "Uso práctico de inteligencia artificial para organizar tareas, analizar información y optimizar procesos de trabajo.",
  },
  {
    name: "Ciberseguridad en Sistemas de Control e Infraestructuras Críticas",
    institution: "FCyT UADER",
    year: "2023",
    description:
      "Protección de sistemas de control, riesgos en infraestructuras críticas y fundamentos de seguridad en entornos sensibles.",
  },
] as const;

export const technologyGroups = [
  {
    name: "Interfaz",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Material UI", "Vite"],
    context: "Componentes reutilizables, formularios, estados de interfaz y experiencias responsive.",
  },
  {
    name: "Backend y datos",
    technologies: ["Node.js", "Express", "PostgreSQL", "Supabase", "Neon", "Strapi", "TypeORM"],
    context: "APIs, modelos relacionales, migraciones, autenticación y reglas de negocio.",
  },
  {
    name: "Seguridad",
    technologies: ["JWT", "bcrypt", "TOTP", "Cookies HTTP-only", "RLS", "SHA-256", "NIST NVD"],
    context: "Sesiones, permisos, validaciones, monitoreo de integridad y análisis web.",
  },
  {
    name: "Infraestructura e integraciones",
    technologies: ["Docker", "Vercel", "Hostinger", "Cloudinary", "Mercado Pago", "GA4", "GitHub"],
    context: "Despliegue, imágenes, pagos, analítica y servicios externos.",
  },
] as const;
