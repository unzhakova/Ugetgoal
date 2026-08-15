import { Link } from "wouter";
import AnchorLink from "@/components/site/anchor-nav";

/** Пункты меню ведут на якоря, которых на странице пока нет — так же, как в
 *  макете. Переход идёт роутером: страница не перезагружается, а прокрутка
 *  уходит наверх, потому что искать нечего. */
export default function SiteHeader() {
  return (
    <div className="header-wrap">
      <div className="hero-wrap">
        <header className="site-header">
          <Link className="wordmark" href="/" aria-label="u.get(goal) home">
            u.get(goal)
          </Link>
          <nav className="primary-nav" aria-label="Primary navigation">
            <AnchorLink anchor="architecture">Architecture</AnchorLink>
            <AnchorLink anchor="systems">Systems</AnchorLink>
            <AnchorLink anchor="performance">Performance</AnchorLink>
          </nav>
          <AnchorLink className="initialize" anchor="initialize">
            Initialize
          </AnchorLink>
        </header>
      </div>
    </div>
  );
}
