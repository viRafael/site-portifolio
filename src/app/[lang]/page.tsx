import { notFound } from "next/navigation";
import { Effects } from "@/components/Effects";
import { ExperienceEntry } from "@/components/ExperienceEntry";
import { ProjectCard } from "@/components/ProjectCard";
import { RichText } from "@/components/RichText";
import { Sidebar } from "@/components/Sidebar";
import { getDictionary } from "@/content";
import { site } from "@/content/site";
import { hasLocale } from "@/content/types";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const { about, experience, projects, ui, sidebar, footer } = dict;
  const labels = {
    newTab: ui.opensInNewTab,
    privateProject: ui.privateProject,
    viewSource: ui.viewSource,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: sidebar.role,
    url: `${site.url}/${lang}`,
    email: `mailto:${site.email}`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universidade Federal da Bahia",
      url: "https://www.ufba.br",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "BR",
    },
    knowsAbout: ["NestJS", "TypeScript", "Node.js", "Prisma", "Docker", "Software Engineering"],
    sameAs: [site.github, site.linkedin],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a className="skip-link" href="#conteudo">
        {ui.skipToContent}
      </a>
      <Effects />
      <div id="cursor-glow" aria-hidden="true" />
      <div className="wrapper">
        <Sidebar dict={dict} />

        <main className="right" id="conteudo">
          <section id="sobre" aria-labelledby="sobre-titulo">
            <h2 className="section-label" id="sobre-titulo">
              {about.title}
            </h2>
            <div className="about-text">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>
                  <RichText text={p} newTabLabel={ui.opensInNewTab} />
                </p>
              ))}
            </div>
            <dl className="stats">
              {about.stats.map((s) => (
                <div key={s.value} className="stat">
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="experiencia" aria-labelledby="experiencia-titulo">
            <h2 className="section-label" id="experiencia-titulo">
              {experience.title}
            </h2>
            <ol className="entry-list">
              {experience.items.map((item) => (
                <ExperienceEntry key={item.id} item={item} newTabLabel={ui.opensInNewTab} />
              ))}
            </ol>
            <a
              href={sidebar.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-link"
            >
              {experience.resumeLink}
              <span className="sr-only"> ({ui.opensInNewTab})</span>
            </a>
          </section>

          <section id="projetos" aria-labelledby="projetos-titulo">
            <h2 className="section-label" id="projetos-titulo">
              {projects.title}
            </h2>
            <ul className="entry-list">
              {projects.items.map((project) => (
                <ProjectCard key={project.id} project={project} labels={labels} />
              ))}
            </ul>
          </section>

          <footer className="footer-note">
            <RichText text={footer} newTabLabel={ui.opensInNewTab} />
          </footer>
        </main>
      </div>
    </>
  );
}
