import { ArrowRight, CodeXml, Database, Download, Server } from "lucide-react";
import { portraitImage, portraitWebp, resumeUrl } from "@/data/portfolio";
import { StarBackground } from "./StarBackground";

const stackLayers = [
  { name: "Interface", technology: "React.js", icon: CodeXml },
  { name: "API", technology: "Node.js & Express.js", icon: Server },
  { name: "Database", technology: "MongoDB", icon: Database },
];

export const HeroSection = () => {
  return (
    <section
      id="hero"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-var(--header-height))] flex-col border-b bg-hero text-left"
    >
      <div className="container grid flex-1 items-center gap-10 py-14 sm:py-20 md:grid-cols-[minmax(0,1.13fr)_minmax(0,1fr)] xl:gap-20">
        <div className="hero-copy min-w-0">
          <h1 id="hero-title" className="text-[clamp(4.75rem,12vw,9rem)] leading-[0.9] font-bold tracking-[-0.05em]">
            Vikas
          </h1>
          <p className="mt-5 text-[clamp(1.5rem,4vw,2.625rem)] leading-tight font-semibold tracking-[-0.045em] text-primary sm:mt-6">
            MERN Stack Developer
          </p>
          <p className="mt-5 max-w-[33rem] text-pretty leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
            I build responsive websites, full-stack applications, and REST APIs.
            I&apos;m open to internships, full-stack developer roles, and freelance projects.
          </p>
          <div className="mt-7 flex max-w-72 flex-col gap-3 min-[440px]:max-w-none min-[440px]:flex-row min-[440px]:flex-wrap sm:mt-8">
            <a href="#projects" className="cosmic-button">
              View Projects
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={resumeUrl} download="Vikas-Resume.pdf" className="secondary-button hover:bg-secondary">
              <Download size={18} aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>

        <div className="w-full max-w-[21rem] justify-self-center overflow-hidden rounded-[1.75rem] border border-primary/20 bg-card/70 shadow-lg shadow-primary/8 md:max-w-[31rem] md:justify-self-end">
          <div className="relative isolate flex justify-center bg-[radial-gradient(ellipse_at_50%_38%,hsl(var(--primary)/0.24),transparent_72%)] px-6 pt-5">
            <StarBackground />
            <picture className="block w-full max-w-[12.5rem] sm:max-w-[15rem] md:max-w-[clamp(12rem,38svh,22rem)]">
              <source srcSet={portraitWebp} type="image/webp" />
              <img {...portraitImage} loading="eager" fetchPriority="high" className="h-auto w-full" />
            </picture>
          </div>
          <dl aria-label="MERN stack layers" className="hidden grid-cols-[1fr_1.45fr_1fr] divide-x divide-primary/15 border-t border-primary/15 bg-card/80 lg:grid">
            {stackLayers.map(({ name, technology, icon: LayerIcon }) => (
              <div key={name} className="px-3 py-3 xl:px-4">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <LayerIcon size={15} className="shrink-0 text-primary" aria-hidden="true" />
                  {name}
                </dt>
                <dd className="mt-1 text-sm font-semibold tracking-tight">{technology}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
