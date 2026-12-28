import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/brand";
import { collections, products } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = [
    "", "/sobre", "/projetos", "/colecoes", "/joias", "/contato", "/privacidade",
    ...collections.filter((item) => !item.editorial).map((item) => `/colecoes/${item.slug}`),
    ...products.filter((item) => !item.editorial).map((item) => `/joias/${item.slug}`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path || "/"}` }));
}
