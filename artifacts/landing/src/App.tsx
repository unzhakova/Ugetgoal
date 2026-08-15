import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import SiteHeader from "@/components/site/SiteHeader";
import { takeAnchor } from "@/components/site/anchor-nav";
import SiteFooter from "@/components/site/SiteFooter";
import Home from "@/pages/Home";
import Audience from "@/pages/cases/Audience";
import Saas from "@/pages/cases/Saas";
import Cpl from "@/pages/cases/Cpl";
import Hypotheses from "@/pages/cases/Hypotheses";
import Narrative from "@/pages/cases/Narrative";
import NotFound from "@/pages/not-found";

/** В макете каждый кейс был отдельным файлом, и переход открывал страницу
 *  сверху. Роутер меняет содержимое, не трогая прокрутку, поэтому позицию
 *  сбрасываем сами.
 *
 *  Если переход был к блоку — «All cases» ведёт на главную к списку кейсов, —
 *  прокручиваем к нему, а не наверх. Разметка к этому моменту уже на месте:
 *  эффекты выполняются после того, как страница отрисована. */
function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    const anchor = takeAnchor();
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
          <Route path="/cases/audience" component={Audience} />
          <Route path="/cases/saas" component={Saas} />
          <Route path="/cases/cpl" component={Cpl} />
          <Route path="/cases/hypotheses" component={Hypotheses} />
          <Route path="/cases/narrative" component={Narrative} />
          <Route component={NotFound} />
        </Switch>
        <SiteFooter />
      </div>
    </WouterRouter>
  );
}

export default App;
