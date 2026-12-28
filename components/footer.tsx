import Link from "next/link";
import { Camera, MessageCircle } from "lucide-react";
import { brand, instagramUrl, mapsDirectionsUrl } from "@/lib/brand";
import { Logo } from "@/components/logo";

export function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div className="footer-brand">
        <Logo />
        <p>{brand.tagline}.</p>
      </div>
      <nav aria-label="Navegação do rodapé">
        <h2 className="eyebrow">Explore</h2>
        <Link href="/projetos">Projetos</Link>
        <Link href="/sobre">Sobre a Vivace</Link>
      </nav>
      <div>
        <h2 className="eyebrow">Atendimento</h2>
        <Link href="/contato">Fale com a Vivace</Link>
        <a href={`mailto:${brand.email}`}>{brand.email}</a>
        <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
          {brand.address.street}<br />{brand.address.district}, {brand.address.city} – {brand.address.region}
        </a>
        <div className="footer-social">
          {instagramUrl && <a href={instagramUrl} aria-label="Instagram da Vivace" target="_blank" rel="noopener noreferrer"><Camera size={20} strokeWidth={1.45} aria-hidden /></a>}
          <a href={brand.contactHub} aria-label="Canais de WhatsApp da Vivace" target="_blank" rel="noopener noreferrer"><MessageCircle size={20} strokeWidth={1.45} aria-hidden /></a>
        </div>
      </div>
    </div>
    <div className="shell footer-bottom">
      <small>© {new Date().getFullYear()} {brand.name}. Todos os direitos reservados.</small>
      <span>Site desenvolvido pela <a href="https://www.instagram.com/crystallcode/" target="_blank" rel="noopener noreferrer">Crystal Code</a>.</span>
      <Link href="/privacidade">Política de privacidade</Link>
    </div>
  </footer>;
}
