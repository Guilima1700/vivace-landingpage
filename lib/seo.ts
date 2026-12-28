import type { Metadata } from "next";
import { brand, siteUrl } from "@/lib/brand";

export const siteDescription = "Vivace Joias em Itabaiana, Sergipe. Explore joias em ouro 18k e prata, descubra ideias de presentes e consulte a equipe pelo WhatsApp.";

export function pageMetadata(title: string, description: string, path: string, image?: string, editorial?: boolean): Metadata {
  const images = [image ?? "/images/social.jpg"];
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    robots: !siteUrl || editorial ? { index: false, follow: true } : undefined,
    openGraph: { title: `${title} | ${brand.name}`, description, url: siteUrl ? path : undefined, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
