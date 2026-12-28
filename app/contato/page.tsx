import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { brand, mapsDirectionsUrl } from "@/lib/brand";
import { contactLimits } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Atendimento", "Fale com a Vivace sobre peças, coleções e atendimento personalizado.", "/contato");

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ assunto?: string | string[] }> }) {
  const { assunto } = await searchParams;
  const subject = typeof assunto === "string" ? assunto.replace(/[\r\n]/g, " ").slice(0, contactLimits.subject) : "";
  const canSend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
  const address = brand.address;
  return <div className="inner-page shell">
    <Breadcrumbs items={[{ label: "Atendimento" }]} />
    <div className="contact-layout">
      <section className="contact-intro">
        <p className="eyebrow eyebrow--line">Atendimento personalizado</p>
        <h1>Vamos <em>conversar?</em></h1>
        <p>Seja para conhecer uma joia, escolher um presente ou perguntar sobre uma coleção, conte o que você tem em mente.</p>
        <div className="contact-channels">
          <a href={`mailto:${brand.email}`}><Mail size={21} strokeWidth={1.4} aria-hidden /><span><strong>E-mail</strong>{brand.email}</span><ArrowUpRight size={16} aria-hidden /></a>
          <a href={brand.contactHub} target="_blank" rel="noopener noreferrer"><MessageCircle size={21} strokeWidth={1.4} aria-hidden /><span><strong>WhatsApp</strong>Escolher uma consultora</span><ArrowUpRight size={16} aria-hidden /></a>
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={21} strokeWidth={1.4} aria-hidden /><address><strong>Como chegar</strong>{address.street}<br />{address.district}, {address.city} – {address.region}<br />CEP {address.postalCode}</address><ArrowUpRight size={16} aria-hidden /></a>
        </div>
      </section>
      <ContactForm subject={subject} email={brand.email} canSend={canSend} />
    </div>
  </div>;
}
