import Image from "next/image";
import { Breadcrumbs, ContactAction, PageIntro } from "@/components/ui";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

const description = "Anéis de formatura, aliança gravada e outros projetos realizados pela Vivace, com registros das peças finalizadas.";
export const metadata = pageMetadata("Projetos", description, "/projetos", projects[0].images[0].src);

export default function ProjectsPage() {
  return <div className="inner-page shell">
    <Breadcrumbs items={[{ label: "Projetos" }]} />
    <PageIntro eyebrow="Portfólio Vivace" description="Veja como ficaram as peças e compare os registros de projeto com o resultado final.">Do desenho <em>à joia.</em></PageIntro>
    <div className="project-list">
      {projects.map((project) => <article id={project.id} className="project-detail" key={project.id}>
        <div className="project-detail__copy">
          <p className="eyebrow eyebrow--line">Ouro 18k</p>
          <h2>{project.name}</h2>
          <p>{project.description}</p>
        </div>
        <div className="project-detail__images">
          {project.images.map((image) => <figure key={image.src}>
            <div><Image src={image.src} alt={image.alt} fill sizes="(max-width: 650px) 92vw, (max-width: 1050px) 46vw, 33vw" /></div>
            <figcaption>{image.label}</figcaption>
          </figure>)}
        </div>
      </article>)}
    </div>
    <div className="section-end"><ContactAction>Conversar sobre um projeto</ContactAction></div>
  </div>;
}
