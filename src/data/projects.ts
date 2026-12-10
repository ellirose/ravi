import type { Locale } from "@/i18n/dictionaries";

export type Platform = "web" | "mobile" | "bot";
export type Sector = "commerce" | "health" | "travel" | "saas" | "media" | "education" | "sports" | "property" | "social" | "food" | "creative" | "automation";
export const projectFilters = ["all", "web", "mobile", "ai", "commerce", "health", "travel"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type Project = {
  id: string;
  title: string;
  /** Domain shown as plain text (no outbound link). */
  site?: string;
  platforms: Platform[];
  sector: Sector;
  ai?: boolean;
  /** Redesign concept rather than a client build. */
  concept?: boolean;
  stack: string[];
  summary: Record<Locale, string>;
};

const p = (
  id: string,
  title: string,
  platforms: Platform[],
  sector: Sector,
  stack: string[],
  summary: [string, string, string],
  extra: Partial<Pick<Project, "site" | "ai" | "concept">> = {},
): Project => ({ id, title, platforms, sector, stack, summary: { en: summary[0], pt: summary[1], es: summary[2] }, ...extra });

/** Ordered for the "All" view: flagship work first, web and mobile interleaved. */
export const projects: Project[] = [
  p("flowclinic", "FlowClinic", ["web"], "health", ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS"], [
    "AI-powered clinic management SaaS that automates patient journeys, scheduling and WhatsApp communication.",
    "SaaS de gestão de clínicas com IA que automatiza a jornada do paciente, agendamentos e a comunicação por WhatsApp.",
    "SaaS de gestión de clínicas con IA que automatiza el recorrido del paciente, las citas y la comunicación por WhatsApp.",
  ], { site: "flowclinic.ai", ai: true }),
  p("mirai-beauty", "Mirai Beauty AI", ["mobile"], "health", ["React Native", "FastAPI", "PostgreSQL", "OpenAI Vision", "Google Cloud Vision"], [
    "AI skin analysis and personalised makeup recommendations from a single selfie.",
    "Análise de pele com IA e recomendações de maquiagem personalizadas a partir de uma única selfie.",
    "Análisis de piel con IA y recomendaciones de maquillaje personalizadas a partir de un solo selfie.",
  ], { ai: true }),
  p("dream-yacht", "Dream Yacht Worldwide", ["web"], "travel", ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"], [
    "An immersive global yacht-charter website that makes discovering and booking sailing holidays effortless.",
    "Site imersivo de fretamento de iates no mundo todo, que torna simples descobrir e reservar férias velejando.",
    "Web inmersiva de alquiler de yates en todo el mundo que hace fácil descubrir y reservar vacaciones a vela.",
  ], { site: "dreamyachtcharter.com" }),
  p("flux-ai", "Flux AI", ["mobile"], "creative", ["Swift", "SwiftUI", "FastAPI", "Python"], [
    "AI image generator for iOS — turn a prompt into art across dozens of styles in seconds.",
    "Gerador de imagens com IA para iOS — transforme um prompt em arte em dezenas de estilos, em segundos.",
    "Generador de imágenes con IA para iOS: convierte un prompt en arte en decenas de estilos, en segundos.",
  ], { ai: true }),
  p("yellow-ai", "Yellow.ai", ["web"], "saas", ["React", "Next.js", "TypeScript", "Tailwind CSS"], [
    "A modern, high-performance website for an AI-first customer-service platform.",
    "Site moderno e de alta performance para uma plataforma de atendimento ao cliente baseada em IA.",
    "Web moderna y de alto rendimiento para una plataforma de atención al cliente basada en IA.",
  ], { site: "yellow.ai", ai: true }),
  p("aczone", "Aczone", ["mobile"], "commerce", ["React Native", "Node.js", "MongoDB", "OpenAI", "Stripe"], [
    "Fashion shopping made easy — trend collections, AI-personalised picks and one-tap checkout.",
    "Moda sem complicação — coleções de tendência, sugestões personalizadas por IA e checkout em um toque.",
    "Moda sin complicaciones: colecciones de tendencia, sugerencias personalizadas con IA y pago en un toque.",
  ], { ai: true }),
  p("teampulse", "TeamPulse", ["web"], "sports", ["React", "Node.js", "PostgreSQL", "WebSocket", "Sports Data API"], [
    "Real-time korfball match analytics with live performance insights for smarter coaching decisions.",
    "Análise de partidas de korfebol em tempo real, com insights de desempenho ao vivo para decisões técnicas melhores.",
    "Analítica de partidos de korfball en tiempo real, con datos de rendimiento en vivo para decidir mejor.",
  ]),
  p("imean", "iMean AI", ["web"], "travel", ["React", "Next.js", "Node.js", "TypeScript"], [
    "An AI travel assistant that plans flights, hotels and day-by-day itineraries from a single chat.",
    "Assistente de viagem com IA que planeja voos, hotéis e roteiros dia a dia em uma única conversa.",
    "Asistente de viaje con IA que planifica vuelos, hoteles e itinerarios día a día desde un solo chat.",
  ], { site: "imean.ai", ai: true }),
  p("healthy-smile", "Healthy Smile", ["mobile"], "health", ["Flutter", "FastAPI", "PostgreSQL", "Google Maps", "Stripe"], [
    "Smart dental care: appointments, treatment tracking and oral-health insights in one seamless app.",
    "Cuidado odontológico inteligente: consultas, acompanhamento de tratamentos e saúde bucal em um só app.",
    "Cuidado dental inteligente: citas, seguimiento de tratamientos y salud bucal en una sola app.",
  ]),
  p("predis", "Predis.ai", ["web"], "saas", ["React", "Next.js", "TypeScript", "Tailwind CSS"], [
    "A conversion-focused website for an AI ad generator that runs the whole ad workflow.",
    "Site focado em conversão para um gerador de anúncios com IA que cuida de todo o fluxo de criação.",
    "Web orientada a conversión para un generador de anuncios con IA que gestiona todo el flujo creativo.",
  ], { site: "predis.ai", ai: true }),
  p("uniqlo", "UNIQLO", ["web"], "commerce", ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS"], [
    "A minimal, mobile-first redesign of a global e-commerce experience — multi-language and multi-currency.",
    "Redesign minimalista e mobile-first de um e-commerce global — multi-idioma e multimoeda.",
    "Rediseño minimalista y mobile-first de un e-commerce global, multidioma y multimoneda.",
  ], { concept: true }),
  p("spell-ai", "Spell AI", ["mobile"], "creative", ["Swift", "SwiftUI", "Node.js", "OpenAI API"], [
    "AI art maker: create characters, chat with them and bring photos to life.",
    "Criador de arte com IA: crie personagens, converse com eles e dê vida às suas fotos.",
    "Creador de arte con IA: crea personajes, chatea con ellos y da vida a tus fotos.",
  ], { ai: true }),
  p("zarpo", "Zarpo", ["web"], "travel", ["React", "TypeScript", "Tailwind CSS", "Node.js"], [
    "Hotel and travel-package booking with smart search, exclusive deals and WhatsApp support.",
    "Reservas de hotéis e pacotes de viagem com busca inteligente, ofertas exclusivas e atendimento por WhatsApp.",
    "Reservas de hoteles y paquetes de viaje con búsqueda inteligente, ofertas exclusivas y soporte por WhatsApp.",
  ], { site: "zarpo.com.br" }),
  p("chat-bots", "WhatsApp & Telegram Bots", ["bot"], "automation", ["Node.js", "Python", "OpenAI", "MongoDB", "PostgreSQL", "Redis", "Docker", "Webhooks"], [
    "Conversational bots that answer customers, take orders and book appointments 24/7.",
    "Bots conversacionais que atendem clientes, recebem pedidos e agendam horários 24 horas por dia.",
    "Bots conversacionales que atienden clientes, toman pedidos y reservan citas las 24 horas.",
  ], { ai: true }),
  p("search-image", "Search Image", ["mobile"], "commerce", ["React Native", "Node.js", "PostgreSQL", "OpenAI", "Stripe"], [
    "AI fashion discovery: snap or upload a look and shop visually similar pieces.",
    "Descoberta de moda com IA: fotografe ou envie um look e compre peças visualmente parecidas.",
    "Descubrimiento de moda con IA: fotografía o sube un look y compra prendas visualmente similares.",
  ], { ai: true }),
  p("aurelia-clinic", "Aurélia Clinic", ["web"], "health", ["React", "TypeScript", "Tailwind CSS", "Vite"], [
    "A calm, responsive website for a health and aesthetics clinic, with specialist profiles and booking.",
    "Site responsivo e acolhedor para uma clínica de saúde e estética, com perfis de especialistas e agendamento.",
    "Web serena y responsive para una clínica de salud y estética, con perfiles de especialistas y reservas.",
  ]),
  p("timeleft", "Timeleft", ["mobile"], "social", ["React Native", "Node.js", "PostgreSQL"], [
    "Brings strangers together over curated dinners — smart matching, bookings and group chat.",
    "Reúne desconhecidos em jantares com curadoria — combinação inteligente, reservas e chat em grupo.",
    "Reúne a desconocidos en cenas seleccionadas: emparejamiento inteligente, reservas y chat grupal.",
  ], { site: "timeleft.com" }),
  p("muscle-fitness", "Muscle Fitness", ["web"], "sports", ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"], [
    "A bold fitness platform connecting members with coaches, programmes and training content.",
    "Plataforma fitness marcante que conecta alunos a treinadores, programas e conteúdo de treino.",
    "Plataforma fitness llamativa que conecta a socios con entrenadores, programas y contenido.",
  ]),
  p("fly-delivery", "Fly Delivery", ["mobile"], "food", ["Kotlin", "Android SDK", "Firebase", "Google Maps"], [
    "Food delivery for Android: discover restaurants, order favourites and track them to your door.",
    "Delivery de comida para Android: descubra restaurantes, peça seus favoritos e acompanhe até a porta.",
    "Delivery de comida para Android: descubre restaurantes, pide tus favoritos y síguelos hasta tu puerta.",
  ]),
  p("printful", "Printful", ["web"], "commerce", ["React", "Next.js", "TypeScript", "Tailwind CSS"], [
    "A redesign of the print-on-demand experience focused on clarity, usability and conversion.",
    "Redesign da experiência de impressão sob demanda com foco em clareza, usabilidade e conversão.",
    "Rediseño de la experiencia de impresión bajo demanda centrado en claridad, usabilidad y conversión.",
  ], { concept: true }),
  p("upshot", "Upshot Beauty & Salon", ["web"], "health", ["Next.js", "Node.js", "PostgreSQL", "OpenAI API", "Stripe"], [
    "A polished digital showcase for beauty services, collections and salon professionals.",
    "Vitrine digital refinada para serviços de beleza, coleções e profissionais do salão.",
    "Escaparate digital cuidado para servicios de belleza, colecciones y profesionales del salón.",
  ], { ai: true }),
  p("fashora", "Fashora", ["mobile"], "commerce", ["Flutter", "Firebase", "Stripe"], [
    "Trend-led fashion shopping with curated collections, wishlists and secure checkout.",
    "Compras de moda guiadas por tendências, com coleções selecionadas, lista de desejos e checkout seguro.",
    "Compras de moda guiadas por tendencias, con colecciones, lista de deseos y pago seguro.",
  ]),
  p("villas", "Villas Hotel & Resort", ["web"], "travel", ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Google Maps"], [
    "A refined hospitality website showcasing villas, rooms and resort experiences with direct booking.",
    "Site de hotelaria refinado que apresenta vilas, quartos e experiências do resort com reserva direta.",
    "Web hotelera refinada que presenta villas, habitaciones y experiencias del resort con reserva directa.",
  ]),
  p("studies", "Studies", ["web"], "education", ["React", "Node.js", "PostgreSQL", "OpenAI API", "Stripe"], [
    "An online learning platform connecting students with courses, resources and inspiration.",
    "Plataforma de ensino online que conecta estudantes a cursos, materiais e inspiração.",
    "Plataforma de aprendizaje online que conecta a estudiantes con cursos, recursos e inspiración.",
  ], { ai: true }),
  p("herlipto", "Her lip to", ["web"], "commerce", ["Next.js", "TypeScript", "Tailwind CSS"], [
    "A refined e-commerce experience for a Japanese fashion brand — elegant, feminine, timeless.",
    "E-commerce refinado para uma marca de moda japonesa — elegante, feminino e atemporal.",
    "E-commerce refinado para una marca de moda japonesa: elegante, femenina y atemporal.",
  ], { site: "herlipto.jp" }),
  p("video-mag", "Video Mag", ["web"], "media", ["Next.js", "Node.js", "PostgreSQL", "Cloudinary", "YouTube API"], [
    "A dynamic video magazine for travel, fashion, music and technology stories.",
    "Revista de vídeo dinâmica com histórias de viagem, moda, música e tecnologia.",
    "Revista de vídeo dinámica con historias de viajes, moda, música y tecnología.",
  ]),
  p("winter", "Winter Fashion", ["web"], "commerce", ["Next.js", "NestJS", "PostgreSQL", "Stripe", "Cloudinary"], [
    "A modern e-commerce experience for curated apparel, footwear and accessories.",
    "Experiência de e-commerce moderna para roupas, calçados e acessórios selecionados.",
    "Experiencia de e-commerce moderna para ropa, calzado y accesorios seleccionados.",
  ]),
  p("stayhome", "Stayhome", ["web"], "property", ["React", "Node.js", "PostgreSQL", "Google Maps", "Stripe"], [
    "A real-estate platform for discovering, comparing and securing your next home.",
    "Plataforma imobiliária para descobrir, comparar e garantir o seu próximo lar.",
    "Plataforma inmobiliaria para descubrir, comparar y asegurar tu próximo hogar.",
  ]),
  p("darich", "Darich", ["web"], "commerce", ["Next.js", "React"], [
    "An elegant, high-performance e-commerce website for a Japanese fashion brand.",
    "E-commerce elegante e de alta performance para uma marca de moda japonesa.",
    "E-commerce elegante y de alto rendimiento para una marca de moda japonesa.",
  ], { site: "darich.shop" }),
];

/** Flagship projects rotating in the spotlight. */
export const spotlight = ["flowclinic", "mirai-beauty", "dream-yacht", "flux-ai", "teampulse", "aczone"].map((id) => projects.find((x) => x.id === id)!);

export const projectSrc = (pr: Project) => `/projects/${pr.id}.webp`;
export const PROJECT_W = 1672;
export const PROJECT_H = 941;

export const matchesFilter = (pr: Project, f: ProjectFilter) =>
  f === "all" ||
  (f === "web" && pr.platforms.includes("web")) ||
  (f === "mobile" && pr.platforms.includes("mobile")) ||
  (f === "ai" && !!pr.ai) ||
  f === pr.sector;

export const projectStats = {
  total: projects.length,
  web: projects.filter((x) => x.platforms.includes("web")).length,
  mobile: projects.filter((x) => x.platforms.includes("mobile")).length,
  ai: projects.filter((x) => x.ai).length,
};
