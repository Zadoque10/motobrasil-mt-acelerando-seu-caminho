import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { History } from "lucide-react";
import { PHOTOS, SITE, commonsImg } from "@/lib/site";

type Chapter = {
  when: string;
  title: string;
  text: string;
  img?: string;
  /** true = texto e foto de exemplo, trocar pela história real */
  placeholder?: boolean;
};

// Linha do tempo. Só o ano de abertura e as duas lojas são fatos confirmados:
// os capítulos marcados com placeholder precisam da história real do sogro.
const CHAPTERS: Chapter[] = [
  {
    when: String(SITE.foundedYear),
    title: "A porta se abre",
    text: "A Moto Brasil começa na Av. General Mello, no Dom Aquino, com balcão de peças e muita vontade.",
    img: commonsImg(PHOTOS.cuiaba.file, 700),
  },
  {
    when: "Anos 2000",
    title: "A oficina ganha nome",
    text: "Quem comprava peça começou a pedir pra instalar. Nasce a oficina multimarcas.",
    img: commonsImg(PHOTOS.oficina.file, 700),
    placeholder: true,
  },
  {
    when: "Anos 2010",
    title: "Moto que trabalha",
    text: "Com a cidade rodando de entrega, a loja passa a alugar motos revisadas pela própria oficina.",
    img: commonsImg(PHOTOS.cg.file, 700),
    placeholder: true,
  },
  {
    when: "2025",
    title: "Duas lojas em Cuiabá",
    text: "A matriz no Dom Aquino ganha uma irmã na região do Pedra 90, pertinho de quem roda na região sul.",
    img: commonsImg(PHOTOS.bros.file, 700),
  },
  {
    when: "Próximo capítulo",
    title: "Sua história aqui",
    text: "Tem foto antiga com a sua moto na loja? Manda pra gente que ela entra no museu.",
  },
];

function Card({ c, i }: { c: Chapter; i: number }) {
  return (
    <article className="relative shrink-0 w-[78vw] sm:w-[420px] h-[460px] rounded-2xl overflow-hidden border border-border/60 bg-card">
      {c.img ? (
        <img
          src={c.img}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover sepia-[.55] contrast-110 brightness-[.6]"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-brasil opacity-25" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <span className="absolute top-4 left-5 font-display text-white/15 text-[7rem] leading-none select-none">
        {String(i + 1).padStart(2, "0")}
      </span>
      {c.placeholder && (
        <span className="absolute top-4 right-4 rounded-full bg-black/60 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/70">
          história de exemplo
        </span>
      )}
      <div className="absolute bottom-0 p-6">
        <p className="font-display text-5xl text-secondary leading-none mb-2">{c.when}</p>
        <h3 className="font-display text-3xl text-white mb-2">{c.title}</h3>
        <p className="text-white/75">{c.text}</p>
      </div>
    </article>
  );
}

export function MuseuSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  // quanto a faixa de cartões precisa andar pra mostrar o último inteiro
  useLayoutEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (el) setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduce]);

  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const header = (
    <div className="container mx-auto mb-10">
      <span className="eyebrow inline-flex items-center gap-2">
        <History className="w-4 h-4" /> Museu da loja
      </span>
      <h2 className="heading-lg text-foreground">
        {new Date().getFullYear() - SITE.foundedYear} anos de <span className="text-gradient">graxa e estrada</span>
      </h2>
    </div>
  );

  if (reduce) {
    return (
      <section id="museu" className="section-padding bg-gradient-dark scroll-mt-20">
        {header}
        <div className="flex gap-6 overflow-x-auto px-5 pb-4 snap-x">
          {CHAPTERS.map((c, i) => (
            <div key={c.title} className="snap-start">
              <Card c={c} i={i} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="museu" ref={ref} className="relative h-[300vh] bg-gradient-dark scroll-mt-20">
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden pt-16">
        {header}
        <motion.div ref={trackRef} className="flex w-max gap-6 px-5 md:px-[8vw] will-change-transform" style={{ x }}>
          {CHAPTERS.map((c, i) => (
            <Card key={c.title} c={c} i={i} />
          ))}
        </motion.div>
        <div className="container mx-auto mt-8">
          <div className="h-1 w-full bg-border/60 rounded-full overflow-hidden">
            <motion.div className="h-full bg-gradient-brasil" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}
