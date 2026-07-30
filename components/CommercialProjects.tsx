import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { commercialProjects, type CommercialProject } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ProjectFacts({ project }: { project: CommercialProject }) {
  const facts = [
    ["Contexto", project.context],
    ["Problema", project.problem],
    ["Solución", project.solution],
    ["Mi participación", project.participation],
  ] as const;

  return (
    <dl className="project-facts">
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      <div>
        <dt>Stack</dt>
        <dd className="stack-line">{project.stack.join(" · ")}</dd>
      </div>
    </dl>
  );
}

function ProjectLinks({ project }: { project: CommercialProject }) {
  return (
    <div className="project-links">
      {project.links.map((link) => (
        <ExternalLink key={link.href} href={link.href}>
          {link.label}
        </ExternalLink>
      ))}
    </div>
  );
}

function MobileDetails({ project }: { project: CommercialProject }) {
  return (
    <details className="mobile-project-details">
      <summary>
        {project.detailLabel}
        <ChevronDown aria-hidden="true" size={18} />
      </summary>
      <div className="mobile-details-content">
        <ProjectFacts project={project} />
      </div>
    </details>
  );
}

function AndreaProject({ project }: { project: CommercialProject }) {
  const image = project.images[0];
  return (
    <article className="commercial-project project-andrea" aria-labelledby={`${project.id}-title`}>
      <div className="project-image-frame image-reveal">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 767px) 100vw, 62vw"
          className="project-image"
        />
      </div>
      <div className="project-copy">
        <div>
          <h3 id={`${project.id}-title`}>{project.name}</h3>
          <p className="project-meta">{project.type} · {project.status}</p>
          <p className="project-summary">{project.summary}</p>
        </div>
        <div className="desktop-project-details"><ProjectFacts project={project} /></div>
        <MobileDetails project={project} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function XeneizeProject({ project }: { project: CommercialProject }) {
  return (
    <article className="commercial-project project-xeneize" aria-labelledby={`${project.id}-title`}>
      <div className="xeneize-images">
        {project.images.map((image, index) => (
          <figure key={image.src} className={index === 1 ? "project-image-secondary" : ""}>
            <div className="project-image-frame image-reveal">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={index === 0 ? "(max-width: 767px) 100vw, 62vw" : "31vw"}
                className="project-image"
              />
            </div>
            <figcaption>{image.label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="project-heading-row">
        <div>
          <h3 id={`${project.id}-title`}>{project.name}</h3>
          <p className="project-meta">{project.type} · {project.status}</p>
        </div>
        <p className="project-summary">{project.summary}</p>
      </div>
      <div className="desktop-project-details xeneize-facts"><ProjectFacts project={project} /></div>
      <MobileDetails project={project} />
      <ProjectLinks project={project} />
    </article>
  );
}

function UruguaiProject({ project }: { project: CommercialProject }) {
  const image = project.images[0];
  return (
    <article className="commercial-project project-uruguai" aria-labelledby={`${project.id}-title`}>
      <div className="project-image-frame image-reveal">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 767px) 100vw, 1200px"
          className="project-image"
        />
      </div>
      <div className="project-heading-row">
        <div>
          <h3 id={`${project.id}-title`}>{project.name}</h3>
          <p className="project-meta">{project.type} · {project.status}</p>
        </div>
        <p className="project-summary">{project.summary}</p>
      </div>
      <div className="desktop-project-details uruguai-facts"><ProjectFacts project={project} /></div>
      <MobileDetails project={project} />
      <ProjectLinks project={project} />
    </article>
  );
}

export function CommercialProjects() {
  const [andrea, xeneize, uruguai] = commercialProjects;

  return (
    <section id="proyectos" className="commercial-section section-space" aria-labelledby="commercial-title">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            label="Proyectos comerciales"
            title="Productos reales, decisiones claras."
            titleId="commercial-title"
            description="Interfaces, administración, datos e integraciones en una misma experiencia."
          />
        </Reveal>

        <Reveal><AndreaProject project={andrea} /></Reveal>
        <Reveal><XeneizeProject project={xeneize} /></Reveal>
        <Reveal><UruguaiProject project={uruguai} /></Reveal>
      </div>
    </section>
  );
}
