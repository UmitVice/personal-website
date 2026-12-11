import type { CompanyProject } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { format } from "@/i18n/format";
import { ExternalLink } from "./external-link";

interface CompanyCardProps {
  locale: Locale;
  project: CompanyProject;
  index: number;
  total: number;
}

export function CompanyCard({ locale, project, index, total }: CompanyCardProps) {
  const t = getDictionary(locale).slide;

  return (
    <article
      id={project.id}
      className="card"
      role="group"
      aria-roledescription="slide"
      aria-label={format(t.position, { index: index + 1, count: total, name: `${project.company}, ${project.name}` })}
    >
      <p className="card-meta">
        <span lang="en">{project.company}</span>
        <span>{project.period}</span>
      </p>
      <h3 className="card-title">{project.name}</h3>
      <p className="card-role">{project.role}</p>

      <ul className="card-highlights">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <ul className="chips" aria-label={format(t.technologies, { name: project.name })}>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      {project.links.length > 0 && (
        <ul className="card-links" aria-label={format(t.references, { name: project.name })}>
          {project.links.map((link) => (
            <li key={link.href}>
              <ExternalLink className="card-link" href={link.href} locale={locale} context={project.company}>
                {link.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
