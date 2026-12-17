import { ArrowUpRight } from "lucide-react";
import { portraitImage, portraitWebp } from "@/data/portfolio";

export const AboutSection = () => {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="section-spacing relative text-left">
      <div className="container">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_1.65fr] md:gap-10 lg:gap-16">
          <div>
            <h2 id="about-title" className="section-title">
              About Me
            </h2>
            <div className="mt-5 max-w-prose space-y-5 leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                I&apos;m Vikas. I use practical projects to learn how a full-stack
                application fits together. I like starting with one user flow and
                working through the interface, the API, and how the data is stored.
              </p>
              <p>
                When something breaks, I trace the problem from the browser to
                the server. That helps me understand the tools I&apos;m using and
                make the next version easier to maintain.
              </p>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-base font-semibold text-primary underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
              >
                Get in touch
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="w-full max-w-48 justify-self-center rounded-3xl border border-primary/20 bg-card p-2 shadow-md shadow-primary/8 sm:max-w-56 md:order-first">
            <picture className="block overflow-hidden rounded-2xl border border-primary/10 bg-primary/5 bg-[radial-gradient(ellipse_at_50%_34%,hsl(var(--primary)/0.2),transparent_72%)] px-4 pt-4">
              <source srcSet={portraitWebp} type="image/webp" />
              <img {...portraitImage} loading="lazy" className="h-auto w-full" />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
};
