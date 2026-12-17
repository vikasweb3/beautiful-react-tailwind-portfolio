import { ChevronDown, ExternalLink, Github } from "lucide-react";
import { featuredProjects } from "@/data/projects";

const linkTypes = [
  { key: "demo", label: "Live Demo", icon: ExternalLink },
  { key: "source", label: "Source Code", icon: Github },
];

function getExternalUrl(value) {
  if (!value) return null;

  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export const ProjectsSection = () => {
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="section-spacing relative bg-background text-left">
      <div className="container">
        <h2 id="projects-title" className="section-title mb-9 sm:mb-12">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 xl:gap-8">
          {featuredProjects.map((project) => {
            const PreviewIcon = project.previewIcon;

            return (
              <article
                key={project.id}
                aria-labelledby={`${project.id}-title`}
                className="card-hover flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card"
              >
                <div className="aspect-[5/2] min-h-40 overflow-hidden border-b bg-section">
                  {project.image ? (
                    <img
                      src={project.image.src}
                      alt={project.image.alt}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="flex size-full flex-col items-center justify-center gap-3 p-5">
                      <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:size-16">
                        <PreviewIcon size={27} aria-hidden="true" />
                      </span>
                      <p className="text-sm font-medium text-muted-foreground">Screenshot pending</p>
                    </div>
                  )}
                </div>

                <div className="space-y-6 p-5 sm:p-6 xl:p-8">
                  <header>
                    <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <p className="text-sm font-medium text-muted-foreground">{project.category}</p>
                      {project.status && (
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                          {project.status}
                        </span>
                      )}
                    </div>
                    <h3 id={`${project.id}-title`} className="text-2xl leading-tight font-semibold tracking-[-0.035em] xl:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                  </header>

                  {project.technologies.length > 0 && (
                    <div>
                      <h4 className="mb-2.5 text-sm font-semibold">Technology stack</h4>
                      <ul className="flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <li key={technology} className="rounded-md bg-secondary/70 px-2.5 py-1.5 text-sm leading-snug font-medium">
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.progress && (
                    <details className="group border-t pt-5 text-sm">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg bg-section px-3 font-semibold transition-colors hover:bg-secondary [&::-webkit-details-marker]:hidden">
                        Development details
                        <ChevronDown size={17} aria-hidden="true" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="mt-4 space-y-4">
                        <div>
                          <h4 className="font-semibold">Implemented functionality</h4>
                          {project.progress.implemented.length > 0 ? (
                            <ul className="mt-2 list-disc space-y-1 ps-4 text-muted-foreground">
                              {project.progress.implemented.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                          ) : (
                            <p className="mt-1 text-muted-foreground">
                              Implementation details pending confirmation.
                            </p>
                          )}
                        </div>
                        {project.progress.planned.length > 0 && (
                          <div>
                            <h4 className="font-semibold">Planned technical work</h4>
                            <ul className="mt-2 grid list-disc gap-x-6 gap-y-1 ps-4 text-muted-foreground xl:grid-cols-2">
                              {project.progress.planned.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                          </div>
                        )}
                      </div>
                    </details>
                  )}
                </div>

                <dl className="mt-auto grid grid-cols-2 gap-x-3 gap-y-2 border-t bg-section/55 px-5 py-5 text-sm sm:px-6 xl:px-8">
                  {linkTypes.map(({ key, label, icon: Icon }) => {
                    const link = project.links[key];
                    const url = getExternalUrl(link.url);

                    return (
                      <div key={key}>
                        <dt className="font-semibold">{label}</dt>
                        <dd className="mt-1 text-muted-foreground">
                          {url ? (
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${label.toLowerCase()} for ${project.name} (opens in a new tab)`}
                              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border bg-card px-3 font-semibold text-primary transition-colors hover:bg-secondary"
                            >
                              Open {label.toLowerCase()}
                              <Icon size={15} aria-hidden="true" />
                            </a>
                          ) : (
                            link.availability
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
