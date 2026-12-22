import { AboutSection } from "@/modules/home/components/about-section";
import { ArticlesSection } from "@/modules/home/components/articles-section";
import { ContactBand } from "@/modules/home/components/contact-band";
import { HeroSection } from "@/modules/home/components/hero-section";
import { ProjectsSection } from "@/modules/home/components/projects-section";
import { homeContent } from "@/modules/home/data/home-content";

export function HomeView() {
  return (
    <main id="conteudo">
      <HeroSection />
      {homeContent.sections.about ? <AboutSection /> : null}
      {homeContent.sections.projects && homeContent.projects.length > 0 ? (
        <ProjectsSection />
      ) : null}
      {homeContent.sections.articles && homeContent.articles.length > 0 ? (
        <ArticlesSection />
      ) : null}
      {homeContent.sections.contact ? <ContactBand /> : null}
    </main>
  );
}
