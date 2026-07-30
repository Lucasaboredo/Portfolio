import Image from "next/image";
import { ArrowDown, GitFork, MapPin, MessageCircle } from "lucide-react";
import { capabilities, heroImages, profile } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";

export function Hero() {
  return (
    <section id="inicio" className="hero-section" aria-labelledby="hero-title">
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-description">{profile.introduction}</p>

          <div className="hero-actions">
            <a href="#proyectos" className="button button-primary">
              Ver proyectos <ArrowDown aria-hidden="true" size={17} />
            </a>
            <ExternalLink href={profile.github} className="hero-text-link">
              <GitFork aria-hidden="true" size={17} /> Ver mi GitHub
            </ExternalLink>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-text-link"
            >
              <MessageCircle aria-hidden="true" size={17} /> Contacto
            </a>
          </div>

          <p className="hero-location">
            <MapPin aria-hidden="true" size={17} /> {profile.location}
          </p>
        </div>

        <div className="hero-media" aria-label="Vistas de productos publicados">
          {heroImages.map((image, index) => (
            <figure key={image.src} className={`hero-shot hero-shot-${index + 1}`}>
              <div className="hero-shot-frame">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 767px) 100vw, (max-width: 1200px) 30vw, 360px"
                />
              </div>
              <figcaption>{image.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="site-container capability-strip" aria-label="Capacidades principales">
        {capabilities.map((capability) => (
          <span key={capability}>
            <i aria-hidden="true" /> {capability}
          </span>
        ))}
      </div>
    </section>
  );
}
