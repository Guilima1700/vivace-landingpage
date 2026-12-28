import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery";
import { ProductGrid } from "@/components/cards";
import { Breadcrumbs, ContactAction, StructuredData } from "@/components/ui";
import { brand, siteUrl } from "@/lib/brand";
import { getCollection, getProduct, products, relatedProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return pageMetadata(product.name, product.excerpt, `/joias/${slug}`, product.gallery[0].src, product.editorial);
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const collection = getCollection(product.collection);

  return <div className="inner-page shell">
    <Breadcrumbs items={[{ label: "Joias", href: "/joias" }, { label: product.name }]} />
    <div className="product-layout">
      <Gallery photos={product.gallery} name={product.name} />
      <section className="product-detail">
        <p className="eyebrow eyebrow--line">{product.category}</p>
        <h1>{product.name}</h1>
        {collection && <Link className="product-collection" href={`/colecoes/${collection.slug}`}>Coleção {collection.name}</Link>}
        <p>{product.description}</p>
        {product.price && <p className="product-detail__price">{new Intl.NumberFormat("pt-BR", { style: "currency", currency: product.price.currency }).format(product.price.amount)}</p>}
        <ContactAction>Consultar esta joia</ContactAction>
        {product.editorial && <p className="editorial-note">Peça de referência editorial. Fotografias ilustrativas.</p>}
        <h2>Detalhes da peça</h2>
        <dl className="specifications">{product.details.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </section>
    </div>
    <section className="space-section related">
      <h2>Joias <em>relacionadas.</em></h2>
      <ProductGrid items={relatedProducts(product)} />
    </section>
    {!product.editorial && siteUrl && <StructuredData data={{
      "@context": "https://schema.org", "@type": "Product", name: product.name,
      brand: { "@type": "Brand", name: brand.name }, category: product.category,
      description: product.description, image: product.gallery.map((photo) => new URL(photo.src, siteUrl).href),
      offers: product.price ? {
        "@type": "Offer", price: product.price.amount, priceCurrency: product.price.currency, url: `${siteUrl}/joias/${slug}`,
      } : undefined,
    }} />}
  </div>;
}
