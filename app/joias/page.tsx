import { Suspense } from "react";
import { Catalog, CatalogLoading } from "@/components/catalog";
import { Breadcrumbs, PageIntro } from "@/components/ui";
import { products } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

const description = "Explore anéis, brincos, colares, pulseiras e alianças no catálogo Vivace.";
export const metadata = pageMetadata("Catálogo de joias", description, "/joias");

export default function CatalogPage() {
  return <div className="inner-page shell catalog-page">
    <Breadcrumbs items={[{ label: "Joias" }]} />
    <PageIntro eyebrow="O catálogo Vivace" description="Encontre a peça que conversa com o seu momento.">Joias que <em>contam histórias.</em></PageIntro>
    <Suspense fallback={<CatalogLoading />}><Catalog products={products} /></Suspense>
  </div>;
}
