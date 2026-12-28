"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useRef, useState } from "react";
import { boutiqueLines, occasions, recommendLine, type Profile } from "@/lib/boutique";
import { ContactAction } from "@/components/ui";

const steps = [
  { key: "style", title: "Qual estilo combina com você?", options: [
    { id: "delicado", label: "Delicado", description: "Traços leves e detalhes discretos." },
    { id: "classico", label: "Clássico", description: "Formas que combinam com muitas ocasiões." },
    { id: "marcante", label: "Marcante", description: "Uma peça com presença própria." },
  ] },
  { key: "occasion", title: "Que momento você quer celebrar?", options: occasions },
  { key: "piece", title: "Qual tipo de joia você prefere?", options: [
    { id: "anel", label: "Anel" },
    { id: "pulseira", label: "Pulseira" },
    { id: "aberto", label: "Quero descobrir" },
  ] },
] as const;

export function JewelryQuiz() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<Profile>({});
  const panel = useRef<HTMLDivElement>(null);
  const current = steps[step];
  const result = recommendLine(profile);
  const occasion = occasions.find(({ id }) => id === profile.occasion);

  function goTo(next: number) {
    setStep(next);
    panel.current?.focus({ preventScroll: true });
  }

  return <section id="joia-ideal" className="quiz-section" aria-labelledby="quiz-title">
    <div className="shell quiz-layout">
      <div className="quiz-art">
        <Image src="/images/colecao-luz.webp" alt="" fill sizes="(max-width: 850px) 100vw, 47vw" quality={82} />
        <div>
          <p className="eyebrow eyebrow--line">Consultoria Vivace</p>
          <h2 id="quiz-title">Descubra sua <em>joia ideal.</em></h2>
        </div>
      </div>
      <div className="quiz-panel" ref={panel} tabIndex={-1}>
        <div className="quiz-progress">
          <p className="eyebrow" aria-live="polite">{current ? `Etapa ${step + 1} de ${steps.length}` : "Sua recomendação"}</p>
          <progress max={steps.length} value={Math.min(step + 1, steps.length)} aria-label="Progresso da consultoria" />
        </div>
        {current ? <div key={current.key} className="advice-in">
          <h3>{current.title}</h3>
          <fieldset className="quiz-choices">
            <legend className="sr-only">{current.title}</legend>
            {current.options.map((option) => <label key={option.id}>
              <input type="radio" name={current.key} value={option.id} checked={profile[current.key] === option.id}
                onChange={() => setProfile({ ...profile, [current.key]: option.id })} />
              <span>{option.label}{("description" in option) && <small>{option.description}</small>}</span><Check size={17} aria-hidden />
            </label>)}
          </fieldset>
          <div className="quiz-actions">
            {step > 0 && <button className="action action--text" type="button" onClick={() => goTo(step - 1)}><ArrowLeft size={16} aria-hidden /> Voltar</button>}
            <button className="action action--solid" type="button" disabled={!profile[current.key]} onClick={() => goTo(step + 1)}>
              {step === steps.length - 1 ? "Ver recomendação" : "Continuar"}<ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </div> : <div className="quiz-result advice-in">
          <h3>{result.name}</h3>
          <div className="quiz-result-copy">
            <div className="quiz-result-photo"><Image src={result.image} alt={result.alt} fill sizes="110px" /></div>
            <p>{occasion?.line} {result.material} é o ponto de partida para conversar com a Vivace sobre opções e disponibilidade.</p>
          </div>
          <div className="quiz-actions">
            <button className="action action--text" type="button" onClick={() => goTo(steps.length - 1)}><ArrowLeft size={16} aria-hidden /> Voltar</button>
            <ContactAction>Conversar sobre a indicação</ContactAction>
          </div>
          <button className="quiz-restart" type="button" onClick={() => { setProfile({}); goTo(0); }}>Refazer a consultoria</button>
        </div>}
      </div>
    </div>
  </section>;
}

export function GiftGuide() {
  const [selected, setSelected] = useState(occasions[0].id as (typeof occasions)[number]["id"]);
  const occasion = occasions.find(({ id }) => id === selected) ?? occasions[0];
  const line = boutiqueLines.find(({ id }) => id === occasion.reference) ?? boutiqueLines[0];
  return <section id="presentes" className="gift-section shell space-section" aria-labelledby="gift-title">
    <div className="gift-intro">
      <p className="eyebrow eyebrow--line">Guia de presentes</p>
      <h2 id="gift-title">A ocasião pede <em>uma joia.</em></h2>
      <div className="gift-choices" role="group" aria-label="Escolher ocasião">
        {occasions.map(({ id, label }) => <button key={id} type="button" aria-pressed={id === selected} onClick={() => setSelected(id)}>
          {label}<ArrowRight size={17} aria-hidden />
        </button>)}
      </div>
    </div>
    <div className="gift-feature advice-in" key={selected}>
      <Image src={line.image} alt={line.alt} fill sizes="(max-width: 850px) 93vw, 51vw" quality={82} />
      <div className="gift-caption" aria-live="polite">
        <p className="eyebrow">{occasion.label}</p>
        <h3>{line.name}</h3>
        <p>{occasion.line}</p>
        <ContactAction variant="outline">Consultar este presente</ContactAction>
      </div>
    </div>
  </section>;
}
