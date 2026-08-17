import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config/site";

export const dynamic = "force-static";

const ROUTES = [
  { path: "", priority: 1, changeFrequency: "monthly" as const },
  { path: "/ebook/", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/curso/", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/academia/", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/comparador/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/legal/privacidad/", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/legal/terminos/", priority: 0.3, changeFrequency: "yearly" as const },
  {
    path: "/legal/aviso-de-afiliacion/",
    priority: 0.3,
    changeFrequency: "yearly" as const,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE.domain}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
