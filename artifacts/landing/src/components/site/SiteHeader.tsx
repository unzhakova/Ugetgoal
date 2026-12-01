import { Link, useRoute } from "wouter";
import AnchorLink from "@/components/site/anchor-nav";

/** Menu items lead to blocks on the home page. From the home page it is a
 *  scroll in place; from a case page, router navigation and a scroll to the
 *  block, without a reload. */
export default function SiteHeader() {
  // The /kate page has no site header at all: no wordmark, menu or button.
  const [bare] = useRoute("/kate");
  if (bare) return null;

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
          {/* The `initialize` class name is historical — the button styling
              hangs on it. The label and the target are different. */}
          <AnchorLink className="initialize" anchor="cases">
            View Cases
          </AnchorLink>
        </header>
      </div>
    </div>
  );
}
