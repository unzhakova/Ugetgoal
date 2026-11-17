import type { ReactNode } from "react";
import AnchorLink from "@/components/site/anchor-nav";
import ImageZoom from "@/components/site/ImageZoom";

/** Shared shell of a case page: wrapper, back link, title, subtitle and lead.
 *  The body of the particular case follows.
 *
 *  "All cases" leads to the cases block on the home page — through the router,
 *  without a page reload. */

type Props = {
  title: ReactNode;
  titleClassName?: string;
  meta: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
};

export default function CaseLayout({ title, titleClassName, meta, lead, children }: Props) {
  return (
    <div className="hero-wrap">
      <article className="case">
        <AnchorLink className="case__back" anchor="cases">
          ← All cases
        </AnchorLink>
        <h1 className={`case__title${titleClassName ? ` ${titleClassName}` : ""}`}>{title}</h1>
        <div className="case__meta">{meta}</div>
        {lead ? <p className="case__lead">{lead}</p> : null}
        {children}
      </article>
    </div>
  );
}

/** Panel for an illustration. Without `src` it stays a placeholder with a
 *  caption, used wherever an image is not ready yet.
 *
 *  The image is shown whole: the width is bounded by the panel, the height
 *  follows from the aspect ratio, nothing is cropped. It is never stretched
 *  beyond its own size — the tables would go blurry. */
type FigureProps = { src?: string; alt?: string; label?: string; className?: string };

export function CaseFigure({ src, alt, label, className }: FigureProps) {
  const figureClassName = `plane plane--clear case__figure${className ? ` ${className}` : ""}`;

  if (!src) {
    return (
      <div className={figureClassName}>
        <div className="plane__label">{label}</div>
      </div>
    );
  }

  return (
    <figure className={figureClassName}>
      <ImageZoom src={src} alt={alt} />
      {label ? (
        <figcaption className="plane__label case__figure-caption">{label}</figcaption>
      ) : null}
    </figure>
  );
}
