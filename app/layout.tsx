import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/montserrat";
import "@fontsource-variable/inter";
import "@/app/globals.css";
import "@/app/boutique.css";
import "@/app/scroll.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StructuredData } from "@/components/ui";
import { brand, siteUrl, instagramUrl, mapsDirectionsUrl } from "@/lib/brand";
import { siteDescription } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: { default: "Vivace Joias | Brilho que tem origem", template: "%s | Vivace Joias" },
  description: siteDescription,
  applicationName: brand.name,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  robots: siteUrl ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: "Vivace Joias | Brilho que tem origem",
    description: siteDescription,
    siteName: brand.name,
    locale: "pt_BR",
    type: "website",
    url: siteUrl,
    images: [{ url: "/images/boutique-social.jpg", width: 1200, height: 630, alt: "Editorial Vivace Joias" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/boutique-social.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR">
    <body>
      <SmoothScroll />
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>{children}</main>
      <Footer />
      <StructuredData data={{
        "@context": "https://schema.org", "@type": "JewelryStore",
        name: brand.name, url: siteUrl, email: brand.email, taxID: brand.cnpj,
        logo: siteUrl ? `${siteUrl}/images/logo.png` : undefined,
        sameAs: [instagramUrl],
        hasMap: mapsDirectionsUrl,
        address: {
          "@type": "PostalAddress", streetAddress: brand.address.street,
          addressLocality: brand.address.city, addressRegion: brand.address.region,
          postalCode: brand.address.postalCode, addressCountry: "BR",
        },
      }} />
    </body>
  </html>;
}
