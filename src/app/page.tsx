import Link from "next/link";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SocialIcon } from "@/components/Icons";
import { ProjectsSection } from "@/components/ProjectsSection";
import { RichText } from "@/components/RichText";
import { SectionHeading } from "@/components/SectionHeading";
import { SidebarNav } from "@/components/SidebarNav";
import { Spotlight } from "@/components/Spotlight";
import { TechStackSection } from "@/components/TechStackSection";
import { portfolioConfig } from "@/data/portfolio";

export default function HomePage() {
  const {
    site,
    nav,
    socials,
    about,
    experience,
    resume,
    projects,
    stack,
    footer,
  } = portfolioConfig;

  return (
    <div className="group/spotlight relative">
      <Spotlight />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0">
        <a
          href="#content"
          className="absolute left-0 top-0 z-50 block -translate-x-full rounded bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 px-4 py-3 text-sm font-bold uppercase tracking-widest text-white focus-visible:translate-x-0"
        >
          Skip to Content
        </a>

        <div className="lg:flex lg:justify-between lg:gap-4">
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
                <Link href="/">{site.name}</Link>
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                {site.role}
              </h2>
              <p className="mt-4 max-w-xs leading-normal">{site.tagline}</p>
              <SidebarNav items={nav} />
            </div>

            <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
              {socials.map((social) => {
                const isExternal = !social.url.startsWith("mailto:");
                return (
                  <li key={social.platform} className="mr-5 shrink-0 text-xs">
                    <a
                      href={social.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer noopener" : undefined}
                      aria-label={
                        isExternal
                          ? `${social.label} (opens in a new tab)`
                          : social.label
                      }
                      title={social.label}
                      className="block transition-colors hover:text-slate-200 focus-visible:text-slate-200"
                    >
                      <span className="sr-only">{social.label}</span>
                      <SocialIcon platform={social.platform} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </header>

          <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
            <section
              id="about"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
              aria-label="About me"
            >
              <SectionHeading title="About" />
              <div>
                {about.map((paragraph, index) => (
                  <p
                    key={index}
                    className={index < about.length - 1 ? "mb-4" : undefined}
                  >
                    <RichText segments={paragraph} />
                  </p>
                ))}
              </div>
            </section>

            <ExperienceSection items={experience} resume={resume} />

            <ProjectsSection items={projects} />

            <TechStackSection groups={stack} />

            <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
              <p>
                <RichText segments={footer} />
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
