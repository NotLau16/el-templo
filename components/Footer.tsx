import SafeImg from "./SafeImg";

export default function Footer() {
  return (
    <footer className="bg-carbon px-4 py-8 text-center text-xs text-crema/60">
      <SafeImg src="/images/logo.png" alt="El Templo Sandwichería" className="mx-auto mb-3 h-14 w-14 rounded-full object-contain ring-1 ring-oro/30" />
      <p className="font-display text-lg font-bold italic text-oro">El Templo Sandwichería</p>
      <p className="mt-1">Ituzaingó 498 · Nueva Córdoba · Pan ciabatta de masa madre, todos los días.</p>
      <p className="mt-3">Demo de diseño — no es el sitio oficial. Las reseñas mostradas son de ejemplo.</p>
    </footer>
  );
}
