"use client";

import { ArrowDown } from "lucide-react";
import type { PointerEvent } from "react";
import { ActionLink } from "@/components/ui";

export function BoutiqueHero() {
  function magnet(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * .14;
    const y = (event.clientY - bounds.top - bounds.height / 2) * .22;
    event.currentTarget.style.setProperty("--magnet-x", `${x}px`);
    event.currentTarget.style.setProperty("--magnet-y", `${y}px`);
  }

  return <section id="inicio" className="hero boutique-hero" aria-labelledby="hero-title">
    <picture className="hero-picture">
      <source media="(max-width: 650px)" srcSet="/images/boutique-hero-mobile.webp" />
      <img src="/images/boutique-hero.webp" width={1536} height={1024} alt="" fetchPriority="high" />
    </picture>
    <div className="hero-shade" />
    <div className="shell hero-inner">
      <div className="hero-copy">
        <p className="eyebrow eyebrow--line hero-in">Brilho que tem origem</p>
        <h1 id="hero-title">
          <span className="hero-line"><span>A beleza que</span></span>
          <span className="hero-line"><em>eterniza momentos.</em></span>
        </h1>
        <p className="hero-description hero-in">Joias para celebrar histórias, marcar conquistas e revelar a sua essência.</p>
        <div className="hero-in">
          <div className="hero-magnet" onPointerMove={magnet} onPointerLeave={(event) => {
            event.currentTarget.style.removeProperty("--magnet-x");
            event.currentTarget.style.removeProperty("--magnet-y");
          }}>
            <ActionLink href="#vitrine" variant="light">Conheça nosso trabalho</ActionLink>
          </div>
        </div>
      </div>
      <div className="hero-end">
        <a href="#vitrine" className="hero-scroll" aria-label="Rolar até a galeria de peças"><ArrowDown size={16} strokeWidth={1.35} aria-hidden /></a>
        <a href="#localizacao" className="hero-place">Itabaiana <span>·</span> Sergipe</a>
      </div>
    </div>
  </section>;
}
