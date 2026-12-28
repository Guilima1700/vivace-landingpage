import Image from "next/image";
import { Camera, MapPin } from "lucide-react";
import { BoutiqueHero } from "@/components/boutique-hero";
import { BoutiqueShowcase } from "@/components/boutique-showcase";
import { GiftGuide, JewelryQuiz } from "@/components/boutique-advice";
import { VivaceProjects } from "@/components/vivace-projects";
import { VivaceMap } from "@/components/vivace-map";
import { Reveal } from "@/components/reveal";
import { ActionLink, ContactAction } from "@/components/ui";
import { brand, instagramUrl, mapsDirectionsUrl } from "@/lib/brand";

export default function Home() {
  const address = brand.address;

  return <>
    <BoutiqueHero />
    <BoutiqueShowcase />

    <section className="manifesto boutique-story">
      <figure className="manifesto-photo photo-fill">
        <Image src="/images/editorial-pulseiras.webp" alt="Referência editorial de pulseiras douradas sobre seda clara" fill quality={82} sizes="(max-width: 850px) 94vw, 49vw" />
      </figure>
      <Reveal className="manifesto-copy">
        <p className="eyebrow eyebrow--line">A Vivace</p>
        <h2>O que a joia <em>guarda.</em></h2>
        <p>Há conquistas que a gente quer lembrar todos os dias. Um anel de formatura marca uma delas. A pulseira que você escolhe para si, ou recebe de alguém, pode acompanhar muitas outras.</p>
        <p>A Vivace trabalha com ouro 18k, prata e semijoias. Consulte a equipe para conhecer o material e os detalhes de cada peça.</p>
        <ActionLink href="/sobre" variant="outline">Conheça a Vivace</ActionLink>
      </Reveal>
    </section>

    <VivaceProjects />

    <JewelryQuiz />
    <GiftGuide />

    <section id="atendimento" className="appointment concierge">
      <Reveal className="shell appointment-inner">
        <div>
          <p className="eyebrow eyebrow--line">Atendimento personalizado</p>
          <h2>Concierge <em>Vivace.</em></h2>
          <p>Converse com a equipe sobre uma joia, confirme a disponibilidade ou peça ajuda para escolher um presente.</p>
        </div>
        <div className="concierge-links">
          <ContactAction variant="light">Consultar joias no WhatsApp</ContactAction>
        </div>
      </Reveal>
    </section>

    <section id="localizacao" className="shell space-section boutique-visit" aria-labelledby="visit-title">
      <div className="visit-copy">
        <p className="eyebrow eyebrow--line">Vivace em Itabaiana</p>
        <h2 id="visit-title">Visite a <em>Vivace.</em></h2>
        <address>
          <MapPin size={20} strokeWidth={1.45} aria-hidden />
          <div><strong>{address.street}</strong><br />{address.district}, {address.city} – {address.region}<br />CEP {address.postalCode}</div>
        </address>
        <div className="visit-actions">
          <ActionLink href={mapsDirectionsUrl} variant="solid" external>Como chegar</ActionLink>
          <ActionLink href={instagramUrl} variant="text" external><Camera size={17} aria-hidden /> Ver @vivacejoalheria</ActionLink>
        </div>
      </div>
      <VivaceMap />
    </section>
  </>;
}
