import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Tuiuiu } from "@/components/Tuiuiu";

// O que o tuiuiú fala em cada parte do site.
const LINES: Record<string, string> = {
  inicio: "Ô, de boa? Sou o Tuiuiú, mecânico da casa. Rola a tela que eu te mostro tudo!",
  servicos: "Oficina, peça e aluguel. Aqui é tudo num lugar só, sem ficar rodando a cidade.",
  oficina: "Orçamento antes de mexer em qualquer parafuso. Palavra de tuiuiú!",
  pecas: "Não achou a peça? Manda o modelo da moto no Zap que a gente caça pra você.",
  aluguel: "Passa o dedo nas motos e monta o plano. O preço aparece na hora!",
  sobre: "Desde 2002 cuidando de moto de quem trabalha em Cuiabá.",
  museu: "Esse é o museu da loja. Tem foto antiga com sua moto aqui? Manda pra gente!",
  duvidas: "Ficou dúvida? Tá tudo aqui. Se não tiver, chama no WhatsApp.",
  contato: "Tamo no Dom Aquino e no Pedra 90. Passa lá, a porta tá aberta!",
};

export function MascotGuide() {
  const [section, setSection] = useState("inicio");
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const els = Object.keys(LINES)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          setSection(visible[0].target.id);
          setOpen(true);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // a fala some sozinha depois de uns segundos
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setOpen(false), 7000);
    return () => clearTimeout(t);
  }, [open, section]);

  return (
    <div className="fixed left-2 md:left-5 bottom-20 md:bottom-4 z-40 flex items-end gap-1 pointer-events-none">
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="pointer-events-auto w-16 md:w-24 shrink-0 drop-shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
        whileHover={{ scale: 1.08, rotate: -3 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Falar com o Tuiuiú"
        initial={{ x: -120 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 14, delay: 1.2 }}
      >
        <Tuiuiu className="w-full h-auto" pose={open ? "wave" : "idle"} />
      </motion.button>

      <AnimatePresence mode="wait">
        {open && (
          <motion.div
            key={section}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="pointer-events-auto mb-12 md:mb-20 max-w-[220px] md:max-w-[260px] rounded-2xl rounded-bl-sm bg-white text-neutral-900 text-sm leading-snug px-4 py-3 shadow-2xl"
            role="status"
          >
            {LINES[section]}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
