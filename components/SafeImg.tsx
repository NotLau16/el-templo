"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** <img> que muestra un fallback si el archivo todavía no existe en /public/images. */
export default function SafeImg({ src, alt, className, fallback }: { src: string; alt: string; className?: string; fallback?: ReactNode }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, [src]);

  if (failed) return <>{fallback ?? null}</>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={imgRef} src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}
