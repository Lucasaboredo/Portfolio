import { GitFork, MapPin, MessageCircle } from "lucide-react";
import { profile } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";
import { Reveal } from "./Reveal";

export function ContactFooter() {
  return (
    <>
      <section id="contacto" className="contact-section scroll-offset" aria-labelledby="contact-title">
        <div className="site-container contact-grid">
          <Reveal>
            <div>
              <p className="contact-kicker">Contacto</p>
              <h2 id="contact-title">Conversemos sobre el próximo producto.</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="contact-copy">
              <p>
                Estoy interesado en oportunidades de desarrollo frontend, full stack, software engineering y proyectos donde pueda combinar tecnología, producto y aprendizaje.
              </p>
              <div className="contact-actions">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-light"
                >
                  <MessageCircle aria-hidden="true" size={18} /> Escribirme por WhatsApp
                </a>
                <ExternalLink href={profile.whatsapp} className="contact-link">
                  <MessageCircle aria-hidden="true" size={18} /> WhatsApp · 3447 497062
                </ExternalLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-container footer-grid">
          <ExternalLink href={profile.whatsapp} showIcon={false}>
            <MessageCircle aria-hidden="true" size={18} /> WhatsApp · 3447 497062
          </ExternalLink>
          <ExternalLink href={profile.github} showIcon={false}>
            <GitFork aria-hidden="true" size={18} /> github.com/lucasaboredo
          </ExternalLink>
          <span><MapPin aria-hidden="true" size={18} /> {profile.location}</span>
        </div>
        <div className="site-container footer-bottom">
          <span>© {new Date().getFullYear()} Luca Saboredo</span>
          <a href="#inicio">Volver arriba</a>
        </div>
      </footer>
    </>
  );
}
