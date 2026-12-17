import { skillCategories, technologyIcons } from "@/data/portfolio";

const visibleCategories = skillCategories.filter(({ technologies }) => technologies.length > 0);

export const SkillsSection = () => {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="section-spacing relative bg-section text-left">
      <div className="container">
        <div className="mb-9 sm:mb-12">
          <h2 id="skills-title" className="section-title">
            Technical Skills
          </h2>
        </div>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-3 lg:gap-x-10">
          {visibleCategories.map(({ name, icon: CategoryIcon, technologies }) => (
            <li key={name} className="min-w-0 border-t pt-5 sm:pt-6">
              <h3 className="flex items-center gap-2.5 text-base font-semibold">
                <CategoryIcon size={19} className="shrink-0 text-primary" aria-hidden="true" />
                {name}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {technologies.map((technology) => {
                  const TechnologyIcon = technologyIcons[technology];
                  return (
                    <li
                      key={technology}
                      className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-secondary/75 px-2.5 py-1.5 text-sm leading-snug font-medium wrap-anywhere"
                    >
                      {TechnologyIcon && (
                        <TechnologyIcon size={14} className="shrink-0" aria-hidden="true" />
                      )}
                      {technology}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
