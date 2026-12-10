import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronDown, MapPin, ShieldCheck, Store, Wrench } from "lucide-react";
import { SITE, waLink, yearsInBusiness } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/* ------------------------------------------------------------------------ */
/* Moto em SVG: rodas giram de acordo com o scroll                           */
/* ------------------------------------------------------------------------ */
function Wheel({ cx, cy, rotate }: { cx: number; cy: number; rotate: MotionValue<number> }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={38} fill="none" stroke="#0b0b0b" strokeWidth={13} />
      <circle cx={cx} cy={cy} r={38} fill="none" stroke="#2b2b2b" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={25} fill="none" stroke="#8d949c" strokeWidth={3} />
      <motion.g style={{ rotate, originX: `${cx}px`, originY: `${cy}px` }}>
        {[0, 60, 120].map((a) => (
          <line
            key={a}
            x1={cx - 25}
            y1={cy}
            x2={cx + 25}
            y2={cy}
            stroke="#b9c0c8"
            strokeWidth={3}
            transform={`rotate(${a} ${cx} ${cy})`}
          />
        ))}
      </motion.g>
      <circle cx={cx} cy={cy} r={6} fill="#d0d5db" />
    </g>
  );
}

function Moto({ wheel, beam }: { wheel: MotionValue<number>; beam: MotionValue<number> }) {
  return (
    <svg viewBox="0 0 520 200" className="w-[300px] md:w-[460px] h-auto overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff3b0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tank" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2fc06b" />
          <stop offset="100%" stopColor="#127238" />
        </linearGradient>
      </defs>

      {/* farol */}
      <motion.path d="M232 92 L520 40 L520 150 Z" fill="url(#beam)" style={{ opacity: beam }} />

      {/* sombra */}
      <ellipse cx="160" cy="190" rx="150" ry="8" fill="#000" opacity="0.45" />

      <Wheel cx={75} cy={150} rotate={wheel} />
      <Wheel cx={250} cy={150} rotate={wheel} />

      {/* balança e motor */}
      <line x1="75" y1="150" x2="150" y2="138" stroke="#2c2c2c" strokeWidth="8" strokeLinecap="round" />
      <rect x="124" y="112" width="58" height="42" rx="8" fill="#262626" />
      <rect x="132" y="118" width="40" height="6" rx="3" fill="#3a3a3a" />
      <path d="M155 150 C 120 158, 70 150, 36 134" stroke="#c6cbd1" strokeWidth="8" strokeLinecap="round" fill="none" />

      {/* garfo */}
      <line x1="206" y1="82" x2="250" y2="150" stroke="#a7adb4" strokeWidth="7" strokeLinecap="round" />

      {/* rabeta e banco */}
      <path d="M36 104 L80 96 L78 112 L44 114 Z" fill="url(#tank)" />
      <circle cx="38" cy="108" r="4" fill="#ff3b3b" />
      <path d="M72 98 Q100 86 134 94 L132 108 L74 110 Z" fill="#101010" />

      {/* tanque com faixa amarela */}
      <path d="M124 96 Q154 68 200 78 L206 100 L132 110 Z" fill="url(#tank)" />
      <path d="M140 92 Q164 78 196 84" stroke="#f5c400" strokeWidth="5" fill="none" strokeLinecap="round" />

      {/* guidão e farol */}
      <line x1="196" y1="74" x2="214" y2="56" stroke="#1a1a1a" strokeWidth="6" strokeLinecap="round" />
      <circle cx="226" cy="92" r="10" fill="#ffe680" stroke="#2a2a2a" strokeWidth="3" />

      {/* piloto */}
      <path d="M118 98 L156 112 L168 146" stroke="#1d2a44" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M120 96 L142 52" stroke="#1d3d7a" strokeWidth="22" strokeLinecap="round" fill="none" />
      <path d="M140 60 L206 70" stroke="#1d3d7a" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="150" cy="36" r="19" fill="#1f9d55" />
      <path d="M150 17 A 19 19 0 0 1 169 36 L 150 36 Z" fill="#f5c400" />
      <path d="M156 30 L172 32 L170 42 L156 42 Z" fill="#0d1b2a" />
      <rect x="168" y="162" width="10" height="4" rx="2" fill="#111" />
    </svg>
  );
}

/* ------------------------------------------------------------------------ */
/* Cenário: horizonte de Cuiabá (silhueta inspirada na Catedral)             */
/* ------------------------------------------------------------------------ */
const BUILDINGS = Array.from({ length: 42 }, (_, i) => {
  const w = 40 + ((i * 37) % 50);
  const h = 60 + ((i * 53) % 140);
  return { x: i * 58, w, h };
});

function Skyline({ lights }: { lights: MotionValue<number> }) {
  return (
    <svg viewBox="0 0 2500 320" preserveAspectRatio="xMidYMax slice" className="w-full h-full" aria-hidden="true">
      <g fill="#0d0f14">
        {BUILDINGS.map((b, i) => (
          <rect key={i} x={b.x} y={320 - b.h} width={b.w} height={b.h} />
        ))}
        {/* Catedral: duas torres */}
        <rect x="1180" y="120" width="160" height="200" />
        <rect x="1180" y="60" width="40" height="80" />
        <rect x="1300" y="60" width="40" height="80" />
        <path d="M1180 60 L1200 30 L1220 60 Z M1300 60 L1320 30 L1340 60 Z" />
        <path d="M1240 120 Q1260 85 1280 120 Z" />
      </g>
      <motion.g fill="#ffd36b" style={{ opacity: lights }}>
        {BUILDINGS.flatMap((b, i) =>
          Array.from({ length: Math.floor(b.h / 30) }, (_, j) =>
            (i + j) % 3 === 0 ? (
              <rect key={`${i}-${j}`} x={b.x + 8 + (j % 2) * 16} y={320 - b.h + 12 + j * 26} width="7" height="9" />
            ) : null,
          ),
        )}
        <circle cx="1260" cy="160" r="9" />
      </motion.g>
    </svg>
  );
}

const STARS = Array.from({ length: 60 }, (_, i) => ({
  left: (i * 47) % 100,
  top: (i * 31) % 55,
  size: 1 + (i % 3),
}));

/* ------------------------------------------------------------------------ */
/* Hero                                                                     */
/* ------------------------------------------------------------------------ */
export function CinematicHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const still = useMotionValue(0.05);
  const p = reduce ? still : smooth;

  // céu: pôr do sol -> noite
  const sunsetOpacity = useTransform(p, [0, 0.75], [1, 0]);
  const starsOpacity = useTransform(p, [0.35, 0.9], [0, 1]);
  const sunY = useTransform(p, [0, 0.8], ["0%", "140%"]);
  const lights = useTransform(p, [0.3, 0.8], [0.1, 1]);
  const beam = useTransform(p, [0.3, 0.8], [0.15, 1]);

  // parallax
  const farX = useTransform(p, [0, 1], ["0%", "-18%"]);
  const roadX = useTransform(p, [0, 1], ["0px", "-2600px"]);
  const wheel = useTransform(p, [0, 1], [0, 3600]);
  const motoX = useTransform(p, [0, 0.85, 1], ["26vw", "62vw", "110vw"]);
  const motoTilt = useTransform(p, [0, 0.12, 0.85, 1], [0, -2, -2, -6]);

  // textos em 3 atos
  const a1 = useTransform(p, [0, 0.22, 0.3], [1, 1, 0]);
  const a1y = useTransform(p, [0.22, 0.3], [0, -40]);
  const a2 = useTransform(p, [0.28, 0.36, 0.55, 0.62], [0, 1, 1, 0]);
  const a2s = useTransform(p, [0.28, 0.4], [0.9, 1]);
  const a3 = useTransform(p, [0.62, 0.72], [0, 1]);
  const a3y = useTransform(p, [0.62, 0.72], [40, 0]);
  const cueOpacity = useTransform(p, [0, 0.08], [1, 0]);
  const a1Events = useTransform(p, (v) => (v < 0.28 ? "auto" : "none"));
  const a3Events = useTransform(p, (v) => (v > 0.64 ? "auto" : "none"));

  const badges = [
    { icon: ShieldCheck, label: `Desde ${SITE.foundedYear} em Cuiabá` },
    { icon: Wrench, label: "Oficina multimarcas" },
    { icon: Store, label: "2 lojas em Cuiabá" },
  ];

  return (
    <section id="inicio" ref={ref} className={reduce ? "relative h-[100svh]" : "relative h-[340vh]"}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#06070b]">
        {/* céu noturno */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#05060a] via-[#0b1530] to-[#1a1030]" />
        <motion.div className="absolute inset-0" style={{ opacity: starsOpacity }}>
          {STARS.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white/80"
              style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
            />
          ))}
        </motion.div>

        {/* céu de fim de tarde cuiabano */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-[#1b0f3a] via-[#c2410c] to-[#fbbf24]"
          style={{ opacity: sunsetOpacity }}
        />
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 bottom-[26%] w-[46vmin] h-[46vmin] rounded-full bg-gradient-to-b from-[#ffe08a] to-[#ff7a1a] blur-[1px] shadow-[0_0_120px_40px_rgba(255,140,40,0.45)]"
          style={{ y: sunY, opacity: sunsetOpacity }}
        />

        {/* horizonte */}
        <motion.div className="absolute inset-x-0 bottom-[22%] h-[34%] w-[130%]" style={{ x: farX }}>
          <Skyline lights={lights} />
        </motion.div>

        {/* asfalto */}
        <div className="absolute inset-x-0 bottom-0 h-[23%] bg-gradient-to-b from-[#1a1a1d] to-[#0a0a0b]">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-black/70" />
          <motion.div
            className="absolute inset-x-0 top-[38%] h-[6px] opacity-80"
            style={{
              backgroundImage: "repeating-linear-gradient(90deg, #f5c400 0 70px, transparent 70px 140px)",
              backgroundPositionX: roadX,
            }}
          />
        </div>

        {/* moto */}
        <motion.div
          className="absolute bottom-[9%] left-0 z-10"
          style={{ x: motoX, rotate: motoTilt }}
          aria-hidden="true"
        >
          <Moto wheel={wheel} beam={beam} />
        </motion.div>

        {/* véu para leitura */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent pointer-events-none" />

        {/* ATO 1 */}
        <motion.div
          className="absolute inset-0 z-20 flex items-start md:items-center"
          style={{ opacity: a1, y: a1y, pointerEvents: a1Events }}
        >
          <div className="container mx-auto px-4 pt-28 md:pt-0 md:-mt-24">
            <span className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-secondary mb-5">
              <MapPin className="w-4 h-4" /> Av. General Mello · Pedra 90 · {SITE.address.city}-{SITE.address.state}
            </span>
            <h1 className="heading-xl text-white mb-6 leading-[0.92] max-w-4xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
              Sua moto em <span className="text-gradient">boas mãos</span> há {yearsInBusiness()} anos
            </h1>
            <p className="text-lg md:text-xl text-white/85 max-w-xl mb-8">
              Oficina multimarcas, peças e aluguel de motos em Cuiabá. Role a tela e vem dar uma volta com a gente.
            </p>
            <a
              href={waLink("Olá! Gostaria de agendar um serviço na oficina.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 h-14 px-8 rounded-md bg-whatsapp text-white font-bold uppercase tracking-wider shadow-lg shadow-black/40 hover:brightness-110 transition"
            >
              <WhatsAppIcon />
              Agendar pelo WhatsApp
            </a>
          </div>
        </motion.div>

        {/* ATO 2 */}
        <motion.div
          className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
          style={{ opacity: a2, scale: a2s }}
          aria-hidden={true}
        >
          <div className="text-center -mt-32">
            {["Oficina.", "Peças.", "Aluguel."].map((w, i) => (
              <div
                key={w}
                className="font-display text-6xl md:text-[9rem] leading-[0.85] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.7)]"
                style={{ color: i === 1 ? "hsl(var(--secondary))" : undefined }}
              >
                {w}
              </div>
            ))}
            <p className="mt-6 text-white/80 text-lg md:text-xl">Tudo num lugar só, do Dom Aquino ao Pedra 90.</p>
          </div>
        </motion.div>

        {/* ATO 3 */}
        <motion.div className="absolute inset-0 z-20 flex items-start md:items-center" style={{ opacity: a3, y: a3y, pointerEvents: a3Events }}>
          <div className="container mx-auto px-4 pt-28 md:pt-0 md:-mt-28">
            <h2 className="heading-xl text-white leading-[0.92] mb-6 max-w-3xl">
              Cuiabá à noite, <span className="text-gradient">moto revisada</span> no caminho.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href={waLink("Olá! Gostaria de agendar um serviço na oficina.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 h-14 px-8 rounded-md bg-whatsapp text-white font-bold uppercase tracking-wider shadow-lg shadow-black/40 hover:brightness-110 transition"
              >
                <WhatsAppIcon /> Agendar revisão
              </a>
              <a
                href="#aluguel"
                className="inline-flex items-center justify-center h-14 px-8 rounded-md border-2 border-white/30 text-white font-bold uppercase tracking-wider hover:border-secondary hover:text-secondary transition"
              >
                Ver motos pra alugar
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              {badges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2.5 bg-black/40 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2"
                >
                  <badge.icon className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span className="text-sm font-medium text-white">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* dica de scroll */}
        {!reduce && (
          <motion.div
            className="absolute bottom-[25%] left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-white/80 text-xs uppercase tracking-[0.3em]"
            style={{ opacity: cueOpacity }}
          >
            Role pra acelerar
            <ChevronDown className="w-7 h-7 mt-1 animate-bounce" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
