import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { brand } from "@/lib/brand";

export function ActionLink({ href, children, variant = "solid", external = false, icon = "arrow" }: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "light" | "outline" | "text";
  external?: boolean;
  icon?: "arrow" | "message";
}) {
  const className = `action action--${variant}`;
  const Icon = icon === "message" ? MessageCircle : external ? ArrowUpRight : ArrowRight;
  const content = <>{children}<Icon size={16} strokeWidth={1.45} aria-hidden /></>;
  return external
    ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{content}</a>
    : <Link className={className} href={href}>{content}</Link>;
}

export function ContactAction({ variant = "solid", children }: {
  variant?: "solid" | "light" | "outline" | "text";
  children?: ReactNode;
}) {
  return <ActionLink href={brand.contactHub} external variant={variant} icon="message">
    {children ?? "Fale com a Vivace"}
  </ActionLink>;
}

export function SectionHeading({ eyebrow, title, italic, description }: {
  eyebrow: string;
  title: string;
  italic?: string;
  description?: string;
}) {
  return <div className="section-heading">
    <p className="eyebrow eyebrow--center">{eyebrow}</p>
    <h2>{title}{italic && <> <em>{italic}</em></>}</h2>
    {description && <p className="section-description">{description}</p>}
  </div>;
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className="breadcrumbs" aria-label="Caminho de navegação"><ol>
    <li><Link href="/">Início</Link></li>
    {items.map((item) => <li key={item.label}>
      {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
    </li>)}
  </ol></nav>;
}

export function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

export function PageIntro({ eyebrow, children, description }: { eyebrow: string; children: ReactNode; description?: string }) {
  return <div className="page-intro">
    <p className="eyebrow eyebrow--center">{eyebrow}</p>
    <h1>{children}</h1>
    {description && <p className="section-description">{description}</p>}
  </div>;
}
