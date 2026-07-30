import { CommercialProjects } from "@/components/CommercialProjects";
import { ContactFooter } from "@/components/ContactFooter";
import { EducationTechnologies } from "@/components/EducationTechnologies";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <CommercialProjects />
        <EducationTechnologies />
        <ContactFooter />
      </main>
    </>
  );
}
