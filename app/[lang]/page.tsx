import { notFound } from "next/navigation";
import { getContent, hasLocale } from "@/content";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Skills } from "@/components/skills";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const content = getContent(lang);

  return (
    <>
      <a href="#main" className="skip-link">
        {content.ui.skipToContent}
      </a>
      <SiteHeader locale={lang} content={content} />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero content={content} />
        <div className="doodle">
          <About content={content.about} />
          <Experience locale={lang} content={content.experience} />
          <Skills content={content.skills} />
          <Projects content={content.projects} ui={content.ui} />
          <Contact content={content.contact} ui={content.ui} />
        </div>
      </main>
      <SiteFooter content={content} />
    </>
  );
}
