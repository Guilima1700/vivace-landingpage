import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ActionLink } from "@/components/ui";
import { projects } from "@/lib/projects";

export function VivaceProjects() {
  return <section id="projetos" className="shell space-section" aria-labelledby="projects-title">
    <div className="section-bar">
      <div>
        <p className="eyebrow eyebrow--line">Projetos Vivace</p>
        <h2 id="projects-title">Do desenho <em>à joia.</em></h2>
        <p className="section-description">Conheça peças realizadas pela Vivace, dos primeiros desenhos aos detalhes do acabamento.</p>
      </div>
      <ActionLink href="/projetos" variant="text">Ver todos os projetos</ActionLink>
    </div>
    <div className="project-preview">
      {projects.map((project) => <Link key={project.id} href={`/projetos#${project.id}`} className="project-card">
        <div className={project.id === "anel-enfermagem" ? "project-card__photo ring-crop" : "project-card__photo"}>
          <Image src={project.images[0].src} alt={project.images[0].alt} fill sizes="(max-width: 650px) 45vw, (max-width: 1050px) 45vw, 24vw" />
        </div>
        <div className="project-card__label">
          <h3>{project.name}</h3><ArrowUpRight aria-hidden size={19} strokeWidth={1.45} />
        </div>
      </Link>)}
    </div>
  </section>;
}
