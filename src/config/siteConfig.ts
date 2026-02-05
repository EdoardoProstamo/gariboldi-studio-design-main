export const SITE_CONFIG = {
  name: "Dr. Gariboldi Stefano",
  title: "Studio Dentistico Dr. Gariboldi Stefano | Dentista Monza",
  description: "Studio dentistico a Monza. Cure odontoiatriche professionali: implantologia, ortodonzia, igiene dentale. Prenota una visita.",
  category: "Studio Dentistico",
  address: {
    street: "Viale Italia, 28",
    city: "Monza",
    province: "MB",
    postalCode: "20900",
    country: "Italia",
    full: "Viale Italia, 28 – 20900 Monza (MB), Italia",
  },
  phone: "+39 039 390 0729",
  phoneDisplay: "039 390 0729",
  piva: "DA INSERIRE",
  hours: "DA INSERIRE",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Viale+Italia+28+Monza+MB+Italia",
  googleReviewsUrl: "DA INSERIRE",
  seo: {
    keywords: ["dentista Monza", "studio dentistico Monza", "clinica dentale Monza"],
  },
} as const;

export const SITE_THEME = {
  palette: "Elegant Navy",
  heroStyle: "Centered with full image",
  servicesStyle: "Modern list with tags",
  graphics: "Thin minimal lines",
  gradients: "Only on cards",
  sectionOrder: ["Hero", "Services", "How We Work", "Reviews", "Contacts"],
  fonts: "System fonts only",
  animations: "Fade-in and slide-up, 200-300ms",
} as const;

export const SERVICES = [
  {
    id: "odontoiatria-generale",
    title: "Odontoiatria Generale",
    description: "Cure conservative, otturazioni, endodonzia e trattamenti per la salute quotidiana dei denti.",
    tags: ["Otturazioni", "Devitalizzazioni", "Estrazioni"],
    image: "service-general",
  },
  {
    id: "implantologia",
    title: "Implantologia",
    description: "Sostituzione di denti mancanti con impianti dentali moderni e tecniche all'avanguardia.",
    tags: ["Impianti singoli", "All-on-4", "Rigenerazione ossea"],
    image: "service-implants",
  },
  {
    id: "ortodonzia",
    title: "Ortodonzia",
    description: "Allineamento dentale per adulti e bambini con apparecchi tradizionali e invisibili.",
    tags: ["Apparecchi invisibili", "Ortodonzia fissa", "Contenzione"],
    image: "service-orthodontics",
  },
  {
    id: "igiene-prevenzione",
    title: "Igiene e Prevenzione",
    description: "Pulizia professionale, sbiancamento e programmi di prevenzione personalizzati.",
    tags: ["Pulizia dentale", "Sbiancamento", "Fluoroprofilassi"],
    image: "IgienePrevenzione.png",
  },
  {
    id: "protesi",
    title: "Protesi Dentali",
    description: "Corone, ponti e protesi mobili per ripristinare funzionalità ed estetica del sorriso.",
    tags: ["Corone", "Ponti", "Protesi mobili"],
    image: "ProtesiDentali.png",
  },
  {
    id: "parodontologia",
    title: "Parodontologia",
    description: "Cura delle gengive e dei tessuti di supporto dei denti per prevenire la perdita dentale.",
    tags: ["Gengivite", "Parodontite", "Chirurgia parodontale"],
    image: "Parodontologia.png",
  },
] as const;

export const REVIEWS = [
  {
    id: 1,
    author: "Utente Google",
    rating: 5,
    date: "DA INSERIRE",
    text: "DA INSERIRE - Inserire estratto breve di una recensione reale",
    source: "Google",
  },
  {
    id: 2,
    author: "Utente Google",
    rating: 5,
    date: "DA INSERIRE",
    text: "DA INSERIRE - Inserire estratto breve di una recensione reale",
    source: "Google",
  },
  {
    id: 3,
    author: "Utente Google",
    rating: 5,
    date: "DA INSERIRE",
    text: "DA INSERIRE - Inserire estratto breve di una recensione reale",
    source: "Google",
  },
] as const;

export const HOW_WE_WORK_STEPS = [
  {
    number: "01",
    title: "Prima Visita",
    description: "Valutazione completa dello stato di salute orale e definizione del piano di trattamento.",
  },
  {
    number: "02",
    title: "Piano Personalizzato",
    description: "Proposta di un percorso terapeutico su misura, con tempi e costi trasparenti.",
  },
  {
    number: "03",
    title: "Trattamento",
    description: "Esecuzione delle cure con tecnologie moderne in un ambiente confortevole.",
  },
  {
    number: "04",
    title: "Controlli Periodici",
    description: "Programma di mantenimento per preservare i risultati nel tempo.",
  },
] as const;
