import type { PropsWithChildren } from 'react';

type SectionShellProps = PropsWithChildren<{
  id?: string;
  className?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}>;

export default function SectionShell({
  id,
  className = '',
  eyebrow,
  title,
  description,
  children,
}: SectionShellProps) {
  return (
    <section id={id} className={`section-shell ${className}`.trim()}>
      {(eyebrow || title || description) && (
        <header className="section-shell__header">
          {eyebrow ? <p className="section-shell__eyebrow">{eyebrow}</p> : null}
          {title ? <h2 className="section-shell__title">{title}</h2> : null}
          {description ? (
            <p className="section-shell__description">{description}</p>
          ) : null}
        </header>
      )}
      {children}
    </section>
  );
}
