import Image from "next/image";
import type { ImageSpec } from "@/types/product";

interface EditorialImageProps {
  image: ImageSpec;
  /** Prioriza la carga (usar únicamente en la imagen principal del viewport inicial) */
  priority?: boolean;
  sizes?: string;
  className?: string;
  aspect?: "square" | "portrait" | "landscape";
  /** Omite el radio y la sombra propios cuando ya vive dentro de una tarjeta que los define (evita doble borde/sombra recortada) */
  flush?: boolean;
  /** Acerca sutilmente la imagen al pasar el cursor por un ancestro `.group` (usar en tarjetas interactivas) */
  zoomOnGroupHover?: boolean;
}

const aspectClasses = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
};

/**
 * Envoltorio consistente para todas las fotografías del sitio: mismas
 * esquinas redondeadas, misma sombra suave. El `alt` viene siempre del
 * contenido (ver IMAGES_GUIDE.md) — nunca se usa una imagen sin justificar
 * su propósito dentro de la sección.
 */
export function EditorialImage({
  image,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  aspect = "landscape",
  flush = false,
  zoomOnGroupHover = false,
}: EditorialImageProps) {
  const wrapperStyle = flush
    ? "bg-lavender-50"
    : "rounded-[var(--radius-card)] bg-lavender-50 shadow-soft";

  return (
    <div
      className={`relative overflow-hidden ${wrapperStyle} ${aspectClasses[aspect]} ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${
          zoomOnGroupHover
            ? "transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.05]"
            : ""
        }`}
      />
    </div>
  );
}
