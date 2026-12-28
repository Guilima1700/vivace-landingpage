import Image from "next/image";
import { Breadcrumbs, ActionLink, ContactAction } from "@/components/ui";
import { storyPhoto } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Sobre a Vivace", "Conheça a essência da Vivace Joias, em Itabaiana, Sergipe.", "/sobre", storyPhoto.src);

export default function AboutPage() {
  return <div className="inner-page">
    <div className="shell">
      <Breadcrumbs items={[{ label: "Sobre a Vivace" }]} />
      <section className="split-intro about-intro">
        <div className="split-intro__copy">
          <p className="eyebrow eyebrow--line">Sobre a Vivace</p>
          <h1>Brilho que<br /> <em>tem origem.</em></h1>
          <p className="split-intro__line">Cada mulher tem brilho próprio.</p>
          <p>Em Itabaiana, Sergipe, a Vivace valoriza a relação entre uma pessoa e a joia que escolhe para si ou para alguém importante.</p>
        </div>
        <div className="split-intro__image photo-fill"><Image src={storyPhoto.src} alt={storyPhoto.alt} fill preload quality={82} sizes="(max-width: 850px) 93vw, 52vw" /></div>
      </section>
    </div>
    <section className="space-section about-manifesto">
      <div className="shell">
        <p className="eyebrow eyebrow--center">Nosso olhar</p>
        <h2>O que uma joia <em>guarda.</em></h2>
        <p>Há peças que passam de uma pessoa para outra. Há peças que encontramos quando queremos lembrar de quem nos tornamos. A joia tem esse lugar na vida, perto da pele e da memória.</p>
        <ActionLink href="/colecoes" variant="text">Explore as coleções</ActionLink>
      </div>
    </section>
    <section className="appointment">
      <div className="shell appointment-inner">
        <div><p className="eyebrow eyebrow--line">Atendimento Vivace</p><h2>Encontre a <em>sua peça.</em></h2><p>Estamos aqui para conversar sobre os detalhes da sua escolha.</p></div>
        <ContactAction variant="light" />
      </div>
    </section>
  </div>;
}
