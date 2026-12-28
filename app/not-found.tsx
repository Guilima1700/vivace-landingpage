import { ActionLink } from "@/components/ui";

export default function NotFound() {
  return <div className="inner-page not-found">
    <p className="eyebrow eyebrow--center">Página 404</p>
    <h1>Essa página <em>se perdeu.</em></h1>
    <p>Volte ao início ou explore o catálogo de joias.</p>
    <div className="not-found__actions"><ActionLink href="/">Voltar ao início</ActionLink><ActionLink href="/projetos" variant="text">Conhecer os projetos</ActionLink></div>
  </div>;
}
