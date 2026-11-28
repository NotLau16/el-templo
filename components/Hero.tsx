"use client";
import { motion } from "framer-motion";
import { Star, MessageCircle } from "lucide-react";
import SafeImg from "./SafeImg";
import { WA_LINK } from "@/lib/utils";

const up = (i: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 * i, duration: 0.6, ease: "easeOut" as const } });

const STRIP = ["Pan ciabatta de masa madre", "Abierto hasta las 6 AM (jue a sáb)", "Retiro en Ituzaingó 498 o delivery", "5.0 ★ en Google"];

export default function Hero() {
  return (
    <>
      <section id="top" className="relative overflow-hidden bg-vino-dark text-crema">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,#6B0F1A_0%,#4A0810_55%,#121010_100%)]" />
        <SafeImg src="/images/hero-sandwich.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-vino-dark/40 to-transparent" />
        <div className="relative mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-center gap-10 px-4 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <div className="max-w-2xl">
            <motion.span {...up(0)} className="mb-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-oro/40 bg-carbon/50 px-3 py-1.5 text-xs font-semibold text-oro">
              <Star size={13} fill="currentColor" /> 5.0 en Google Maps · Nueva Córdoba
            </motion.span>
            <motion.h1 {...up(1)} className="font-impact text-[clamp(2.85rem,6.2vw,5.4rem)] uppercase leading-[0.95] tracking-tight">
              No es un antojo.<br />Es una revelación.
            </motion.h1>
            <motion.p {...up(2)} className="mt-5 max-w-xl text-base text-crema/85 sm:text-lg">
              Pan ciabatta de masa madre, todos los días. 150 g de carne desmechada en cada clásico, y abiertos hasta las 6 AM los jueves, viernes y sábados.
            </motion.p>
            <motion.div {...up(3)} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#menu" className="rounded-full bg-oro px-7 py-3.5 text-center font-bold text-carbon transition hover:brightness-110 active:scale-95">Ver menú y pedir</a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-crema/40 px-7 py-3.5 font-bold transition hover:bg-crema/10 active:scale-95">
                <MessageCircle size={18} /> Pedir por WhatsApp
              </a>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="order-first mx-auto flex shrink-0 items-center justify-center md:order-last md:mx-0"
          >
            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-oro/20 blur-2xl" aria-hidden />
              <SafeImg
                src="/images/logo.png"
                alt="El Templo Sandwichería"
                className="relative h-40 w-40 rounded-full object-contain shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-2 ring-oro/40 sm:h-48 sm:w-48 md:h-64 md:w-64 lg:h-80 lg:w-80"
              />
            </div>
          </motion.div>
        </div>
      </section>
      <div className="overflow-hidden bg-oro py-3 text-carbon" aria-label="Diferenciales">
        <div className="marquee-track flex gap-10 whitespace-nowrap font-impact text-lg uppercase tracking-wide">
          {[...STRIP, ...STRIP, ...STRIP, ...STRIP].map((t, i) => <span key={i} className="flex items-center gap-10">{t}<span aria-hidden>✦</span></span>)}
        </div>
      </div>
    </>
  );
}
