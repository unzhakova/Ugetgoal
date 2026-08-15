import { Link } from "wouter";
import AnchorLink from "@/components/site/anchor-nav";

/** Пункты меню ведут на блоки главной. С главной — прокрутка на месте, со
 *  страницы кейса — переход роутером и прокрутка к блоку, без перезагрузки. */
export default function SiteHeader() {
  return (
    <div className="header-wrap">
      <div className="hero-wrap">
        <header className="site-header">
          <Link className="wordmark" href="/" aria-label="u.get(goal) home">
            u.get(goal)
          </Link>
          <nav className="primary-nav" aria-label="Primary navigation">
            <AnchorLink anchor="system">System</AnchorLink>
            <AnchorLink anchor="foundation">Foundation</AnchorLink>
            <AnchorLink anchor="cases">Cases</AnchorLink>
          </nav>
          {/* Класс `initialize` остался от макета — на нём держится оформление
              кнопки. Надпись и цель другие. */}
          <AnchorLink className="initialize" anchor="cases">
            View Cases
          </AnchorLink>
        </header>
      </div>
    </div>
  );
}
