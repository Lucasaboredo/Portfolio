import { Award, GraduationCap, Layers3 } from "lucide-react";
import { certifications, education, technologyGroups } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function EducationTechnologies() {
  return (
    <>
      <section id="formacion" className="formation-section section-space scroll-offset" aria-labelledby="formation-title">
        <div className="site-container">
          <Reveal>
            <SectionHeading
              label="Formación"
              title="Formación académica y cursos."
              titleId="formation-title"
              description="Una base universitaria en sistemas acompañada por formación aplicada en ciberseguridad e inteligencia artificial."
            />
          </Reveal>

          <Reveal>
            <article className="education-feature">
              <div className="education-mark" aria-hidden="true">
                <GraduationCap />
                <span>{education.period}</span>
              </div>
              <div className="education-main">
                <p>Universidad Autónoma de Entre Ríos</p>
                <h3>{education.title}</h3>
                <span>{education.institution}</span>
              </div>
              <div className="education-status">
                <strong>{education.status}</strong>
                <ul>
                  {education.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </div>
            </article>
          </Reveal>

          <Reveal>
            <div className="courses-heading">
              <Award aria-hidden="true" />
              <div>
                <span>Cursos y certificaciones</span>
                <h3>Formación complementaria confirmada</h3>
              </div>
            </div>
            <div className="course-list">
              {certifications.map((course) => (
                <article key={course.name}>
                  <span className="course-year">{course.year}</span>
                  <div>
                    <h4>{course.name}</h4>
                    <p className="course-institution">{course.institution}</p>
                  </div>
                  <p>{course.description}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="tecnologias" className="technology-context-section section-space" aria-labelledby="technology-title">
        <div className="site-container">
          <Reveal>
            <SectionHeading
              label="Herramientas"
              title="Tecnologías en contexto."
              titleId="technology-title"
              description="Tecnologías utilizadas en productos, integraciones, datos, despliegues y prácticas de seguridad."
            />
          </Reveal>
          <Reveal>
            <div className="technology-heading">
              <Layers3 aria-hidden="true" />
              <p>El stack cambia según el problema; estas agrupaciones muestran dónde se aplica cada herramienta.</p>
            </div>
            <div className="technology-grid">
              {technologyGroups.map((group) => (
                <article key={group.name}>
                  <h3>{group.name}</h3>
                  <p className="technology-list">{group.technologies.join(" · ")}</p>
                  <p>{group.context}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
