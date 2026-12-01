import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import SiteHeader from "@/components/site/SiteHeader";
import { takeAnchor } from "@/components/site/anchor-nav";
import SiteFooter from "@/components/site/SiteFooter";
import Home from "@/pages/Home";
import Kate from "@/pages/Kate";
import SystemsApproachToMarketing from "@/pages/SystemsApproachToMarketing";
import Audience from "@/pages/cases/Audience";
import Saas from "@/pages/cases/Saas";
import Cpl from "@/pages/cases/Cpl";
import Hypotheses from "@/pages/cases/Hypotheses";
import Narrative from "@/pages/cases/Narrative";
import Artist from "@/pages/cases/Artist";
import FederalServices from "@/pages/cases/FederalServices";
import PerformanceFramework from "@/pages/cases/PerformanceFramework";
import Hiring from "@/pages/cases/Hiring";
import NotFound from "@/pages/not-found";

/** The router swaps the content without touching the scroll position, so the
 *  position is reset here instead — a navigation has to open the page at the
 *  top, the way following a link between separate pages would.
 *
 *  If the navigation targeted a block — "All cases" leads to the case list on
 *  the home page — scroll to that block rather than to the top. The markup is
 *  already in place by then: effects run after the page has been rendered.
 *
 *  The current URL hash is also checked so a shared URL such as /#cases works
 *  on a fresh visit, not only after clicking the site's navigation. */
function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    const hashAnchor = window.location.hash.replace(/^#/, "");
    const anchor = takeAnchor() ?? hashAnchor;
    const target = anchor ? document.getElementById(anchor) : null;

    if (target) {
      target.scrollIntoView();
      return;
    }

    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <div className="page">
        <ScrollToTop />
        <SiteHeader />
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/kate" component={Kate} />
          <Route path="/systems-approach-to-marketing" component={SystemsApproachToMarketing} />
          <Route path="/cases/audience" component={Audience} />
          <Route path="/cases/saas" component={Saas} />
          <Route path="/cases/cpl" component={Cpl} />
          <Route path="/cases/hypotheses" component={Hypotheses} />
          <Route path="/cases/narrative" component={Narrative} />
          <Route path="/cases/artist-personality-into-design-system" component={Artist} />
          <Route path="/cases/federal-digital-services-integration" component={FederalServices} />
          <Route path="/cases/national-performance-measurement-framework" component={PerformanceFramework} />
          <Route path="/cases/hiring-approach-based-on-multi-criteria-decision-making" component={Hiring} />
          <Route component={NotFound} />
        </Switch>
        <SiteFooter />
      </div>
    </WouterRouter>
  );
}

export default App;
