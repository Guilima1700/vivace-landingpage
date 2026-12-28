import { CollectionCard } from "@/components/cards";
import { Breadcrumbs, PageIntro, ContactAction } from "@/components/ui";
import { collections } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

const description = "Explore formas orgânicas, reflexos delicados e joias para marcar um compromisso.";
export const metadata = pageMetadata("Coleções", description, "/colecoes");

export default function CollectionsPage() {
  return <div className="inner-page shell">
    <Breadcrumbs items={[{ label: "Coleções" }]} />
    <PageIntro eyebrow="Universo Vivace" description={description}>Nossas <em>coleções.</em></PageIntro>
    {collections.some((collection) => collection.editorial) && <p className="editorial-note note--center">Coleções editoriais · imagens ilustrativas</p>}
    <div className="collection-grid collection-grid--page">
      {collections.map((collection) => <CollectionCard key={collection.slug} collection={collection} heading="h2" />)}
    </div>
    <div className="section-end"><ContactAction variant="text">Converse sobre uma coleção</ContactAction></div>
  </div>;
}
