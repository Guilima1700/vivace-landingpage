import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/cards";
import { Breadcrumbs, ContactAction } from "@/components/ui";
import { collections, getCollection, productsIn } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  return pageMetadata(collection.name, collection.description, `/colecoes/${slug}`, collection.image.src, collection.editorial);
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const pieces = productsIn(slug);
  return <div className="inner-page">
    <div className="shell">
      <Breadcrumbs items={[{ label: "Coleções", href: "/colecoes" }, { label: collection.name }]} />
      <section className="split-intro">
        <div className="split-intro__copy">
          <p className="eyebrow eyebrow--line">{collection.editorial ? "Coleção editorial" : "Coleção Vivace"}</p>
          <h1>{collection.name}</h1>
          <p className="split-intro__line">{collection.line}</p>
          <p>{collection.description}</p>
          <ContactAction variant="text">Consultar esta coleção</ContactAction>
        </div>
        <div className="split-intro__image photo-fill"><Image src={collection.image.src} alt={collection.image.alt} fill preload quality={82} sizes="(max-width: 850px) 93vw, 51vw" /></div>
      </section>
      <section className="space-section related">
        <h2>Joias da <em>coleção.</em></h2>
        {pieces.length ? <ProductGrid items={pieces} /> : <p>As peças desta coleção serão apresentadas aqui.</p>}
      </section>
    </div>
  </div>;
}
