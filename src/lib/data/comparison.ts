export type ComparisonValue = boolean | string;

export interface ComparisonRow {
  feature: string;
  ebook: ComparisonValue;
  curso: ComparisonValue;
  academia: ComparisonValue;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Ideal para",
    ebook: "Quienes desean explorar la jabonería natural",
    curso: "Quienes desean hacer sus primeros jabones",
    academia:
      "Quienes desean desarrollar una habilidad y explorar su potencial como emprendimiento",
  },
  {
    feature: "Formato",
    ebook: "Ebook (más de 200 páginas)",
    curso: "Formación en video",
    academia: "Formación en video",
  },
  {
    feature: "Nivel",
    ebook: "Principiante",
    curso: "Principiante",
    academia: "Principiante a intermedio",
  },
  { feature: "Aprende desde cero", ebook: true, curso: true, academia: true },
  {
    feature: "Recetas incluidas",
    ebook: "50 recetas de línea natural",
    curso: "Diversos proyectos en video",
    academia: "Amplia variedad de proyectos y técnicas",
  },
  { feature: "Cuidado de la piel", ebook: true, curso: true, academia: true },
  {
    feature: "Línea natural",
    ebook: "Sí (enfoque principal)",
    curso: true,
    academia: true,
  },
  { feature: "Línea decorativa", ebook: false, curso: true, academia: true },
  {
    feature: "Ingredientes y aceites esenciales",
    ebook: true,
    curso: true,
    academia: true,
  },
  { feature: "Mentalidad emprendedora", ebook: false, curso: false, academia: true },
  { feature: "Costos y precios", ebook: false, curso: false, academia: true },
  { feature: "Redes sociales", ebook: false, curso: false, academia: true },
  { feature: "Grupo privado", ebook: false, curso: false, academia: true },
  {
    feature: "Asesorías en vivo",
    ebook: false,
    curso: false,
    academia: "Sí (2 al mes)",
  },
  { feature: "Lista de proveedores", ebook: false, curso: true, academia: true },
  { feature: "Certificado", ebook: false, curso: false, academia: true },
  {
    feature: "Garantía oficial de Hotmart",
    ebook: true,
    curso: true,
    academia: true,
  },
  { feature: "Acceso de por vida", ebook: true, curso: true, academia: true },
];
