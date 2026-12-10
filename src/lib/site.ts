// Dados da loja — edite aqui e todo o site atualiza.
export const SITE = {
  name: "Moto Brasil",
  fullName: "Moto Brasil Peças, Acessórios e Oficina Multimarcas",
  foundedYear: 2002,
  whatsapp: "5565984049701",
  whatsappDisplay: "(65) 98404-9701",
  phone: "556530237777",
  phoneDisplay: "(65) 3023-7777",
  address: {
    street: "Av. General Mello, 180",
    district: "Dom Aquino",
    city: "Cuiabá",
    state: "MT",
    zip: "78015-300",
  },
  geo: { lat: -15.6041035, lng: -56.0943194 },
  hours: [
    { days: "Segunda a sexta", time: "08h às 18h" },
    { days: "Sábado", time: "08h às 13h" },
  ],
  instagram: "https://www.instagram.com/motobrasilmt/",
  instagramHandle: "@motobrasilmt",
  facebook: "https://www.facebook.com/motobrasilmt",
  staffLogin: "https://www.motobrasil.net:2096/",
};

export const yearsInBusiness = () => new Date().getFullYear() - SITE.foundedYear;

export const waLink = (msg = "Olá! Vim pelo site e gostaria de mais informações.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const telLink = `tel:+${SITE.phone}`;

export type Unit = {
  id: string;
  name: string;
  tag?: string;
  street: string;
  district: string;
  city: string;
  state: string;
  zip: string;
  mapsQuery: string;
};

// Lojas. A matriz é a primeira.
export const UNITS: Unit[] = [
  {
    id: "dom-aquino",
    name: "Matriz · Dom Aquino",
    street: "Av. General Mello, 180",
    district: "Dom Aquino",
    city: "Cuiabá",
    state: "MT",
    zip: "78015-300",
    mapsQuery: "Moto Brasil, Av. General Mello, 180 - Dom Aquino, Cuiabá - MT",
  },
  {
    id: "pedra-90",
    name: "Filial · Pedra 90",
    tag: "Nova loja",
    street: "Av. A, Qd. 47, Lt. 26",
    district: "Parque Nova Esperança I (região do Pedra 90)",
    city: "Cuiabá",
    state: "MT",
    zip: "78098-570",
    mapsQuery: "Avenida A, Parque Nova Esperança I, Cuiabá - MT, 78098-570",
  },
];

export const mapsLinkFor = (u: Unit) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.mapsQuery)}`;

export const mapsEmbedFor = (u: Unit) =>
  u.id === "dom-aquino"
    ? `https://maps.google.com/maps?q=${SITE.geo.lat},${SITE.geo.lng}&z=16&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(u.mapsQuery)}&z=15&output=embed`;

// ---------------------------------------------------------------------------
// Fotos de exemplo (Wikimedia Commons, licenças livres). Troque pelas fotos
// reais da loja: basta colocar o arquivo em src/assets e importar no lugar.
// ---------------------------------------------------------------------------
export const commonsImg = (file: string, width = 900) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;

export type PhotoCredit = { file: string; author: string; license: string };

export const PHOTOS = {
  cg: {
    file: "Moto Honda Flex Titan CG 150 Mix Fuel Injection 06 2009 Itu.jpg",
    author: "Mariordo (Mario Roberto Durán Ortiz)",
    license: "CC BY-SA 3.0",
  },
  biz: {
    file: "Honda BIZ flex 12 2013 MGF 01.jpg",
    author: "Mariordo (Mario Roberto Durán Ortiz)",
    license: "CC BY-SA 3.0",
  },
  bros: { file: "Honda Bros 150.jpg", author: "Lmportella", license: "CC BY-SA 4.0" },
  oficina: {
    file: "DFC 4703 A mechanic works on a motorcycle engine on the workshop floor focused on repairing the bike amid tools and parts.jpg",
    author: "PattayaPatrol",
    license: "CC BY-SA 4.0",
  },
  cuiaba: { file: "Av. Pres. Getúlio Vargas - Cuiabá-MT.jpg", author: "Paixao 677", license: "CC BY-SA 4.0" },
} satisfies Record<string, PhotoCredit>;

// ---------------------------------------------------------------------------
// Frota de aluguel. ATENÇÃO: modelos e valores abaixo são DE EXEMPLO.
// Troque pelos reais e mude PRICES_ARE_EXAMPLE para false.
// ---------------------------------------------------------------------------
export const PRICES_ARE_EXAMPLE = true;

export type PlanId = "dia" | "semana" | "mes";

export const PLANS: { id: PlanId; label: string; unit: string; unitPlural: string; max: number; hint: string }[] = [
  { id: "dia", label: "Diária", unit: "dia", unitPlural: "dias", max: 6, hint: "Pra um compromisso ou uma emergência" },
  { id: "semana", label: "Semanal", unit: "semana", unitPlural: "semanas", max: 4, hint: "Enquanto a sua moto está na oficina" },
  { id: "mes", label: "Mensal", unit: "mês", unitPlural: "meses", max: 12, hint: "Pra quem trabalha rodando todo dia" },
];

export type Bike = {
  id: string;
  name: string;
  cc: number;
  tagline: string;
  specs: string[];
  photo: PhotoCredit;
  prices: Record<PlanId, number>;
};

export const FLEET: Bike[] = [
  {
    id: "cg",
    name: "Honda CG Titan",
    cc: 160,
    tagline: "A queridinha de quem roda o dia inteiro",
    specs: ["Econômica", "Baú opcional", "Ideal pra entregas"],
    photo: PHOTOS.cg,
    prices: { dia: 89, semana: 449, mes: 1490 },
  },
  {
    id: "biz",
    name: "Honda Biz",
    cc: 125,
    tagline: "Leve, fácil e cabe em qualquer vaga",
    specs: ["Partida elétrica", "Porta-objetos", "Pra cidade"],
    photo: PHOTOS.biz,
    prices: { dia: 69, semana: 349, mes: 1190 },
  },
  {
    id: "bros",
    name: "Honda Bros",
    cc: 160,
    tagline: "Encara buraco, terra e estrada de chão",
    specs: ["Suspensão alta", "Pra MT afora", "Robusta"],
    photo: PHOTOS.bros,
    prices: { dia: 109, semana: 549, mes: 1790 },
  },
];

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
