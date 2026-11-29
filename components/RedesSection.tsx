import { ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { IG_LINK, WA_LINK } from "@/lib/utils";

const CHANNELS = [
  {
    name: "WhatsApp",
    handle: "+54 9 351 628-5224",
    badge: "Respuesta rápida",
    description: "Consultas, pedidos especiales, coordinación de envíos o retiro por Ituzaingó 498.",
    cta: "Escribir por WhatsApp",
    href: WA_LINK,
    icon: MessageCircle,
    cardClass: "bg-vino-dark text-crema border-oro/35 hover:border-oro shadow-[0_14px_34px_rgba(74,8,16,0.22)]",
    iconBoxClass: "bg-oro text-carbon",
    ctaClass: "bg-oro text-carbon",
  },
  {
    name: "Instagram",
    handle: "@eltemplo.sdwch",
    badge: "Comunidad",
    description: "Nuevos sándwiches, promos de trasnoche hasta las 6 AM y todo el detrás de escena.",
    cta: "Seguir en Instagram",
    href: IG_LINK,
    icon: Instagram,
    cardClass: "bg-carbon text-crema border-oro/35 hover:border-oro shadow-[0_14px_34px_rgba(18,16,16,0.22)]",
    iconBoxClass: "bg-vino text-oro ring-1 ring-oro/50",
    ctaClass: "bg-vino text-crema border border-oro/60",
  },
];

export default function RedesSection() {
  return (
    <section id="redes" className="border-t border-vino/10 bg-crema py-12 text-carbon sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-vino">Conectá con El Templo</p>
          <h2 className="mt-2 font-impact text-4xl uppercase text-vino-dark sm:text-5xl lg:text-6xl">Nuestras redes</h2>
          <p className="mt-2 text-sm text-carbon/75 sm:text-base">
            Escribinos directo por WhatsApp o seguinos en Instagram para enterarte primero de las novedades y horarios de trasnoche.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-2">
          {CHANNELS.map((c) => {
            const Icon = c.icon;
            return (
              <a
                key={c.name}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between rounded-3xl border p-5 transition duration-200 hover:-translate-y-1 sm:p-7 ${c.cardClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${c.iconBoxClass}`}>
                      <Icon size={28} />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-oro/40 px-3 py-1 text-xs font-semibold text-oro">
                        {c.badge}
                      </span>
                      <ArrowUpRight size={20} className="text-oro transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-bold italic text-oro">{c.name}</h3>
                  <p className="mt-1 text-lg font-bold tracking-wide text-crema">{c.handle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-crema/80">{c.description}</p>
                </div>

                <div className="mt-7">
                  <span className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition group-hover:brightness-110 ${c.ctaClass}`}>
                    <Icon size={16} />
                    {c.cta}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
