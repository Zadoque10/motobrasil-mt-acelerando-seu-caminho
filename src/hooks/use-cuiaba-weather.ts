import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

/** A partir dessa temperatura (a do ar, não a sensação térmica) o site entra no Modo Cuiabá. */
export const HEAT_THRESHOLD = 34;

type Weather = { temp: number; feels: number };

/** Temperatura atual em Cuiabá pela Open-Meteo (grátis, sem chave). */
export function useCuiabaWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${SITE.geo.lat}&longitude=${SITE.geo.lng}` +
      `&current=temperature_2m,apparent_temperature&timezone=America%2FCuiaba`;
    fetch(url, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) =>
        setWeather({
          temp: Math.round(d.current.temperature_2m),
          feels: Math.round(d.current.apparent_temperature),
        }),
      )
      .catch(() => {
        /* sem clima, sem Modo Cuiabá: o site segue normal */
      });
    return () => ctrl.abort();
  }, []);

  return weather;
}
