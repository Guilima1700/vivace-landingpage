import { CatalogLoading } from "@/components/catalog";
import { PageIntro } from "@/components/ui";

export default function Loading() {
  return <div className="inner-page shell catalog-page">
    <PageIntro eyebrow="O catálogo Vivace">Joias que <em>contam histórias.</em></PageIntro>
    <CatalogLoading />
  </div>;
}
