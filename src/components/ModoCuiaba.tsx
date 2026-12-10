import { useEffect, useState } from "react";
import { HEAT_THRESHOLD, useCuiabaWeather } from "@/hooks/use-cuiaba-weather";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Thermometer, X } from "lucide-react";
import { waLink } from "@/lib/site";

/**
 * Selo de temperatura + Modo Cuiabá.
 * Quando está muito quente, o site troca os destaques pra laranja e mostra
 * uma dica de manutenção. Dá pra ligar e desligar clicando no selo.
 */
export function ModoCuiaba() {
  const weather = useCuiabaWeather();
  const [forced, setForced] = useState<boolean | null>(null);
  const [tipOpen, setTipOpen] = useState(true);

  const hot = weather ? Math.max(weather.temp, weather.feels) >= HEAT_THRESHOLD : false;
  const active = forced ?? hot;

  useEffect(() => {
    document.documentElement.classList.toggle("modo-cuiaba", active);
    return () => document.documentElement.classList.remove("modo-cuiaba");
  }, [active]);

  const shown = weather ? Math.max(weather.temp, weather.feels) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setForced(!active);
          setTipOpen(true);
        }}
        className={`fixed bottom-[5.25rem] md:bottom-auto md:top-24 right-3 md:right-6 z-40 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold backdrop-blur border transition ${
          active
            ? "bg-orange-500/20 border-orange-400/60 text-orange-200 heat-pulse"
            : "bg-black/50 border-white/15 text-white/85 hover:border-white/40"
        }`}
        aria-pressed={active}
        title={active ? "Desligar Modo Cuiabá" : "Ligar Modo Cuiabá"}
      >
        {active ? <Flame className="w-4 h-4" /> : <Thermometer className="w-4 h-4" />}
        {shown !== null ? <>Cuiabá agora {shown}°</> : <>Modo Cuiabá</>}
      </button>

      <div className="heat-haze" aria-hidden="true" />

      <AnimatePresence>
        {active && tipOpen && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="fixed bottom-[8.5rem] md:bottom-auto md:top-[8.75rem] right-3 md:right-6 z-40 w-[min(340px,calc(100vw-1.5rem))] rounded-xl border border-orange-400/40 bg-[#1a0d05]/90 backdrop-blur p-4 shadow-2xl"
            role="status"
          >
            <button
              type="button"
              onClick={() => setTipOpen(false)}
              className="absolute top-2 right-2 text-white/50 hover:text-white"
              aria-label="Fechar dica"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="font-display text-2xl text-orange-300 leading-none mb-1">Modo Cuiabá ligado</p>
            <p className="text-sm text-white/80 mb-3">
              {shown !== null ? `Tá ${shown}° aí fora. ` : ""}Calor assim judia do óleo, da corrente e do pneu.
              Bora dar uma olhada antes de virar prejuízo?
            </p>
            <a
              href={waLink("Olá! Vi o Modo Cuiabá no site e quero agendar uma revisão por causa do calor.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-orange-300 hover:text-orange-200"
            >
              Agendar revisão anticalor →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
