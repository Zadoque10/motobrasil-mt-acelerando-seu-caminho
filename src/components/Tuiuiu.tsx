import { motion, useReducedMotion } from "framer-motion";

type Props = {
  className?: string;
  /** "wave" levanta a asa; "idle" só respira e pisca. */
  pose?: "idle" | "wave";
  title?: string;
};

/**
 * Tuiuiú mecânico: mascote da Moto Brasil.
 * A ave símbolo do Pantanal, de capacete verde e amarelo e chave na ponta do bico.
 * Desenhado em SVG puro, então escala sem perder qualidade e pesa quase nada.
 */
export function Tuiuiu({ className, pose = "idle", title = "Tuiuiú, o mecânico da Moto Brasil" }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 210 250"
      className={className}
      role="img"
      aria-label={title}
      animate={reduce ? undefined : { y: [0, -3, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
    >
      <title>{title}</title>
      <defs>
        <linearGradient id="tt-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dcdcd4" />
        </linearGradient>
        <linearGradient id="tt-helmet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2fc06b" />
          <stop offset="100%" stopColor="#157a3e" />
        </linearGradient>
        <linearGradient id="tt-bill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1b1b1b" />
          <stop offset="100%" stopColor="#3a3a3a" />
        </linearGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx="102" cy="240" rx="40" ry="5" fill="#000" opacity="0.35" />

      {/* pernas */}
      <g stroke="#151515" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M92 178 L90 205 L86 236" />
        <path d="M112 178 L114 205 L118 236" />
        <path d="M86 236 L74 238 M86 236 L94 239" />
        <path d="M118 236 L108 239 M118 236 L130 238" />
      </g>

      {/* corpo */}
      <ellipse cx="98" cy="152" rx="54" ry="34" fill="url(#tt-body)" />
      {/* cauda escura */}
      <path d="M48 146 C 36 150, 30 162, 34 172 C 44 168, 52 162, 58 156 Z" fill="#161616" />

      {/* asa */}
      <motion.g
        style={{ originX: "120px", originY: "140px" }}
        animate={pose === "wave" && !reduce ? { rotate: [0, -28, -10, -28, 0] } : { rotate: 0 }}
        transition={{ duration: 1.4, repeat: pose === "wave" ? Infinity : 0, repeatDelay: 0.8 }}
      >
        <path
          d="M66 140 C 82 126, 116 126, 134 140 C 122 160, 92 168, 64 160 Z"
          fill="#ecece6"
          stroke="#cfcfc6"
          strokeWidth="1.5"
        />
        <path d="M70 156 C 86 160, 104 158, 120 150" stroke="#cfcfc6" strokeWidth="1.5" fill="none" />
      </motion.g>

      {/* pescoço preto */}
      <path d="M116 132 C 122 112, 132 98, 132 80" stroke="#141414" strokeWidth="22" strokeLinecap="round" fill="none" />
      {/* papo vermelho, a marca do tuiuiú */}
      <path d="M113 134 C 116 124, 119 117, 123 110" stroke="#d7263d" strokeWidth="24" strokeLinecap="round" fill="none" />
      <path d="M110 136 C 113 128, 116 122, 119 116" stroke="#ff4d5e" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.6" />

      {/* cabeça */}
      <circle cx="134" cy="66" r="21" fill="#141414" />

      {/* bico */}
      <path d="M146 60 L204 46 L150 78 Z" fill="url(#tt-bill)" />
      <path d="M148 62 L200 48" stroke="#5a5a5a" strokeWidth="1.5" />

      {/* chave de boca presa no bico */}
      <g transform="translate(176 58) rotate(28)">
        <rect x="-3" y="0" width="6" height="30" rx="3" fill="#c9ced6" />
        <path d="M-9 30 a 9 9 0 1 0 18 0 l -4 0 l 0 6 l -10 0 l 0 -6 Z" fill="#c9ced6" />
      </g>

      {/* olho que pisca */}
      <motion.g
        style={{ originX: "140px", originY: "63px" }}
        animate={reduce ? undefined : { scaleY: [1, 1, 0.1, 1] }}
        transition={{ duration: 4, times: [0, 0.92, 0.96, 1], repeat: Infinity }}
      >
        <circle cx="140" cy="63" r="7" fill="#fff" />
        <circle cx="141.5" cy="63.5" r="3.6" fill="#111" />
        <circle cx="142.8" cy="62" r="1.2" fill="#fff" />
      </motion.g>

      {/* capacete */}
      <path d="M110 64 C 110 40, 158 34, 160 58 L 160 61 L 110 68 Z" fill="url(#tt-helmet)" />
      <path d="M113 56 C 122 44, 148 40, 158 52" stroke="#f5c400" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M150 58 L166 58 L162 63 L148 64 Z" fill="#f5c400" />
      <circle cx="122" cy="52" r="1.6" fill="#fff" opacity="0.8" />
    </motion.svg>
  );
}
