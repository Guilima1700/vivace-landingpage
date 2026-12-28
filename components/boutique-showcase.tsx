import Image from "next/image";

const lines = [
  { name: "Peças em ouro 18k", featured: true, image: "/images/projetos/anel-enfermagem.webp", alt: "Anel de formatura em ouro 18k com pedra verde oval" },
  { name: "Prata", image: "/images/editorial-prata.webp", alt: "Imagem ilustrativa de anéis prateados sobre pedra escura" },
  { name: "Semijoias", image: "/images/colecao-luz.webp", alt: "Imagem ilustrativa de um colar com pingente dourado" },
];

export function BoutiqueShowcase() {
  return <section id="vitrine" className="shell space-section boutique-showcase" aria-labelledby="vitrine-title">
    <h2 id="vitrine-title">O que <em>fazemos.</em></h2>
    <div className="showcase-grid">
      {lines.map(({ name, featured, image, alt }) => <figure key={name} className={featured ? "showcase-card showcase-feature" : "showcase-card"}>
        <div className={image.endsWith("anel-enfermagem.webp") ? "showcase-photo ring-crop" : "showcase-photo"}>
          <Image src={image} alt={alt} fill sizes={featured ? "(max-width: 650px) 92vw, 36vw" : "(max-width: 650px) 44vw, 27vw"} />
        </div>
        <figcaption className="showcase-caption">{name}</figcaption>
      </figure>)}
    </div>
  </section>;
}
