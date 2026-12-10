import { useMemo, useRef, useState, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Box, Check, Rotate3d } from "lucide-react";
import {
  FLEET,
  PLANS,
  PRICES_ARE_EXAMPLE,
  brl,
  commonsImg,
  waLink,
  type Bike,
  type PlanId,
} from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/* Cartão com efeito 3D: a foto inclina seguindo o dedo ou o mouse. */
function BikeCard({ bike, selected, onSelect }: { bike: Bike; selected: boolean; onSelect: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 200, damping: 20 });
  const glareX = useTransform(mx, [0, 1], ["0%", "100%"]);

  const onMove = (e: PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      onPointerMove={onMove}
      onPointerLeave={reset}
      aria-pressed={selected}
      className="text-left [perspective:1000px] focus:outline-none group"
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`relative rounded-2xl overflow-hidden border-2 transition-colors bg-card ${
          selected ? "border-secondary shadow-[0_0_40px_-8px_hsl(var(--secondary)/0.6)]" : "border-border/60"
        }`}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={commonsImg(bike.photo.file, 800)}
            alt={`${bike.name} ${bike.cc} (foto ilustrativa)`}
            loading="lazy"
            className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
          />
          <motion.div
            className="absolute inset-0 pointer-events-none mix-blend-overlay"
            style={{
              background: "radial-gradient(circle at var(--gx) 30%, rgba(255,255,255,0.45), transparent 55%)",
              ["--gx" as string]: glareX,
            }}
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            <Rotate3d className="w-3.5 h-3.5" /> 360° em breve
          </span>
          <span className="absolute bottom-3 right-3 rounded bg-black/55 px-2 py-0.5 text-[10px] text-white/80">
            foto ilustrativa
          </span>
        </div>
        <div className="p-5" style={{ transform: "translateZ(20px)" }}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-3xl text-foreground leading-none">{bike.name}</h3>
            <span className="text-sm font-bold text-secondary">{bike.cc}cc</span>
          </div>
          <p className="text-foreground/65 mt-1 mb-3">{bike.tagline}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {bike.specs.map((s) => (
              <span key={s} className="text-xs rounded-full bg-muted px-2.5 py-1 text-foreground/80">
                {s}
              </span>
            ))}
          </div>
          <p className="text-foreground/60 text-sm">
            a partir de <strong className="text-2xl text-foreground font-display tracking-wide">{brl(bike.prices.dia)}</strong>
            /dia
          </p>
        </div>
      </motion.div>
    </button>
  );
}

export function GaragemSection() {
  const [bikeId, setBikeId] = useState(FLEET[0].id);
  const [planId, setPlanId] = useState<PlanId>("semana");
  const [qty, setQty] = useState(1);

  const bike = FLEET.find((b) => b.id === bikeId) ?? FLEET[0];
  const plan = PLANS.find((p) => p.id === planId) ?? PLANS[0];
  const clampedQty = Math.min(qty, plan.max);

  const { total, perDay, savings } = useMemo(() => {
    const days = { dia: 1, semana: 7, mes: 30 }[planId] * clampedQty;
    const t = bike.prices[planId] * clampedQty;
    const sv = bike.prices.dia * days - t;
    return { total: t, perDay: t / days, savings: sv > 0 ? sv : 0 };
  }, [bike, planId, clampedQty]);

  const unitLabel = clampedQty === 1 ? plan.unit : plan.unitPlural;
  const msg = `Olá! Vi no site e quero alugar a ${bike.name} ${bike.cc} no plano ${plan.label.toLowerCase()} por ${clampedQty} ${unitLabel}. Pela simulação deu ${brl(total)}. Tem disponível?`;

  return (
    <section id="aluguel" className="section-padding bg-background scroll-mt-20 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="container mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="eyebrow inline-flex items-center gap-2">
            <Box className="w-4 h-4" /> Garagem de aluguel
          </span>
          <h2 className="heading-lg text-foreground mb-4">
            Escolhe a moto, <span className="text-gradient">vê o preço na hora.</span>
          </h2>
          <p className="text-foreground/70 text-lg">
            Motos revisadas pela nossa própria oficina. Passa o dedo nas fotos, monta o seu plano aqui do lado e
            manda pro WhatsApp já com tudo preenchido.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {FLEET.map((b) => (
              <BikeCard key={b.id} bike={b} selected={b.id === bikeId} onSelect={() => setBikeId(b.id)} />
            ))}
          </div>

          {/* simulador */}
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:sticky lg:top-28 rounded-2xl border border-border/70 bg-gradient-card p-6 shadow-2xl shadow-black/40"
            aria-label="Simulador de aluguel"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-secondary font-bold mb-1">Simulador</p>
            <h3 className="font-display text-3xl text-foreground mb-5">
              {bike.name} <span className="text-foreground/50">{bike.cc}</span>
            </h3>

            <div className="grid grid-cols-3 gap-2 mb-2" role="radiogroup" aria-label="Plano">
              {PLANS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={p.id === planId}
                  onClick={() => setPlanId(p.id)}
                  className={`h-11 rounded-md text-sm font-bold uppercase tracking-wider transition ${
                    p.id === planId
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-muted text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <p className="text-sm text-foreground/55 mb-6">{plan.hint}</p>

            <label htmlFor="qty" className="flex justify-between text-sm text-foreground/80 mb-2">
              <span>Por quanto tempo?</span>
              <strong className="text-foreground">
                {clampedQty} {unitLabel}
              </strong>
            </label>
            <input
              id="qty"
              type="range"
              min={1}
              max={plan.max}
              value={clampedQty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full accent-[hsl(var(--secondary))] mb-6"
            />

            <div className="rounded-xl bg-black/30 border border-border/60 p-4 mb-5">
              <div className="flex items-baseline justify-between">
                <span className="text-foreground/60 text-sm">Total</span>
                <motion.span
                  key={total}
                  initial={{ scale: 1.15, color: "hsl(50 95% 60%)" }}
                  animate={{ scale: 1, color: "hsl(0 0% 95%)" }}
                  className="font-display text-5xl tracking-wide"
                >
                  {brl(total)}
                </motion.span>
              </div>
              <div className="flex justify-between text-sm text-foreground/60 mt-1">
                <span>sai por {brl(perDay)}/dia</span>
                {savings > 0 && <span className="text-primary-light font-semibold">economiza {brl(savings)}</span>}
              </div>
            </div>

            <ul className="space-y-2 mb-6 text-sm">
              {["Revisada pela nossa oficina", "Manutenção em dia durante a locação", "Contrato simples, direto com a loja"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2 text-foreground/80">
                    <Check className="w-4 h-4 text-primary-light shrink-0" /> {t}
                  </li>
                ),
              )}
            </ul>

            <a
              href={waLink(msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 h-14 rounded-md bg-whatsapp text-white font-bold uppercase tracking-wider hover:brightness-110 transition"
            >
              <WhatsAppIcon /> Reservar pelo WhatsApp
            </a>
            <p className="text-[11px] text-muted-foreground mt-3 leading-snug">
              {PRICES_ARE_EXAMPLE
                ? "Valores ilustrativos. Confirme preço, disponibilidade e documentação pelo WhatsApp."
                : "Disponibilidade e documentação confirmadas pelo WhatsApp."}
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
