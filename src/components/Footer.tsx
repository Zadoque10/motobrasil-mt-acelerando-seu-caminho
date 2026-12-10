import { Lock } from "lucide-react";
import logo from "@/assets/logo-white.png";
import { PHOTOS, SITE, UNITS, telLink, waLink } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/60 pb-24 md:pb-0">
      <div className="container mx-auto py-12 px-4 grid gap-10 md:grid-cols-3">
        <div>
          <img src={logo} alt="Moto Brasil" className="h-10 w-auto mb-4" loading="lazy" />
          <p className="text-sm text-muted-foreground max-w-xs">
            Peças, acessórios, oficina multimarcas e aluguel de motos em Cuiabá desde {SITE.foundedYear}.
          </p>
        </div>
        <div className="text-sm space-y-2">
          <p className="font-display text-xl text-foreground">Contato</p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-secondary">
            WhatsApp {SITE.whatsappDisplay}
          </a>
          <a href={telLink} className="block text-muted-foreground hover:text-secondary">
            Telefone {SITE.phoneDisplay}
          </a>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-secondary">
            Instagram {SITE.instagramHandle}
          </a>
        </div>
        <div className="text-sm space-y-2">
          <p className="font-display text-xl text-foreground">Lojas</p>
          {UNITS.map((u) => (
            <p key={u.id} className="text-muted-foreground">
              <span className="text-foreground/80">{u.name}</span>
              <br />
              {u.street} — {u.district}, {u.city}-{u.state}
            </p>
          ))}
          {SITE.hours.map((h) => (
            <p key={h.days} className="text-muted-foreground">
              {h.days}: {h.time}
            </p>
          ))}
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p className="text-center sm:text-left">© {year} {SITE.fullName}. Cuiabá-MT.</p>
          <a
            href={SITE.staffLogin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-secondary transition-colors"
          >
            <Lock className="w-3 h-3" /> Área do funcionário
          </a>
        </div>
      </div>
      <div className="container mx-auto px-4 pb-24 md:pb-5 text-[10px] leading-relaxed text-muted-foreground/70">
        Fotos ilustrativas via Wikimedia Commons:{" "}
        {Object.values(PHOTOS).map((p, i, all) => (
          <span key={p.file}>
            <a
              href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-secondary"
            >
              {p.author}
            </a>{" "}
            ({p.license}){i < all.length - 1 ? ", " : "."}
          </span>
        ))}
      </div>
      <div className="h-1 w-full bg-gradient-brasil" />
    </footer>
  );
}
