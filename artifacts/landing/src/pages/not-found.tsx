import { Link } from "wouter";

/** A page of our own instead of the former Tailwind placeholder: there are no
 *  Tailwind styles in the project any more, so the styling comes from the
 *  site's own stylesheet. */
export default function NotFound() {
  return (
    <div className="hero-wrap">
      <article className="case">
        <h1 className="case__title">Page not found</h1>
        <p className="case__lead">
          There is nothing at this address. The page may have been moved or the link may be
          mistyped.
        </p>
        <Link className="case__back" href="/">
          ← Back to the main page
        </Link>
      </article>
    </div>
  );
}
