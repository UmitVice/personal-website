import Image from "next/image";
import type { CaseStudy, CaseStudySection } from "@/content/projects";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** Bolds a short "Label:" prefix so long bullet lists stay scannable. */
function Bullet({ text }: { text: string }) {
  const separator = text.indexOf(": ");
  if (separator <= 0 || separator > 40) return <li>{text}</li>;

  return (
    <li>
      <strong>{text.slice(0, separator + 1)}</strong> {text.slice(separator + 2)}
    </li>
  );
}

export function CaseSectionContent({ section }: { section: CaseStudySection }) {
  return (
    <div className="case-section-content">
      {section.body && <p>{section.body}</p>}
      {section.bullets && (
        <ul className="case-list">
          {section.bullets.map((bullet) => (
            <Bullet key={bullet} text={bullet} />
          ))}
        </ul>
      )}
      {section.steps && (
        <ol className="case-steps">
          {section.steps.map((step, index) => (
            <li key={step.title}>
              <span aria-hidden="true">{pad(index + 1)}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** Technologies grouped by layer. */
export function CaseStack({ stack }: { stack: NonNullable<CaseStudy["stack"]> }) {
  return (
    <section className="case-section" aria-labelledby="case-stack">
      <h2 id="case-stack">{stack.heading}</h2>
      <dl className="case-stack">
        {stack.groups.map((group) => (
          <div key={group.label}>
            <dt>{group.label}</dt>
            <dd>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Product screenshots with captions. */
export function CaseGallery({ gallery }: { gallery: NonNullable<CaseStudy["gallery"]> }) {
  return (
    <section className="case-gallery" aria-labelledby="case-gallery">
      <h2 id="case-gallery">{gallery.heading}</h2>
      <div className="case-gallery-grid">
        {gallery.images.map((image) => (
          <figure key={image.src}>
            <span className="case-shot">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 900px) 92vw, 580px"
              />
            </span>
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
