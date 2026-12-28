import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { Collection, Product } from "@/lib/catalog";

export function CollectionCard({ collection, heading: Heading = "h3" }: { collection: Collection; heading?: "h2" | "h3" }) {
  return <Link href={`/colecoes/${collection.slug}`} className="collection-card">
    <Image src={collection.image.src} alt={collection.image.alt} fill quality={82}
      sizes="(max-width: 650px) 93vw, (max-width: 1400px) 31vw, 430px" />
    <div className="collection-card__copy">
      <div>
        <Heading>{collection.name}</Heading>
        <p>{collection.line}</p>
      </div>
      <span className="collection-card__arrow"><ArrowUpRight size={20} strokeWidth={1.3} aria-hidden /></span>
    </div>
  </Link>;
}

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function ProductCard({ product }: { product: Product }) {
  return <Link href={`/joias/${product.slug}`} className="product-card">
    <div className="product-card__image">
      <Image src={product.gallery[0].src} alt={product.gallery[0].alt} fill
        sizes="(max-width: 650px) 46vw, (max-width: 1400px) 29vw, 380px" />
      {product.gallery[1] && <Image className="product-card__alternate" src={product.gallery[1].src} alt="" fill
        sizes="(max-width: 650px) 46vw, (max-width: 1400px) 29vw, 380px" />}
      <span className="product-card__arrow"><ArrowDownRight size={18} strokeWidth={1.4} aria-hidden /></span>
    </div>
    <div className="product-card__copy">
      <p className="eyebrow">{product.category}</p>
      <h3>{product.name}</h3>
      <p>{product.excerpt}</p>
      {product.price && <p className="product-card__price">{currency.format(product.price.amount)}</p>}
    </div>
  </Link>;
}

export function ProductGrid({ items, className = "" }: { items: Product[]; className?: string }) {
  return <div className={`product-grid ${className}`}>{items.map((product) => <ProductCard key={product.slug} product={product} />)}</div>;
}
