import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";
import costPerLeadBefore from "@assets/cases/cpl/cost-per-lead-before.png";
import costPerLeadAfter from "@assets/cases/cpl/cost-per-lead-after.png";
import ctrBefore from "@assets/cases/cpl/ctr-before.png";
import ctrAfter from "@assets/cases/cpl/ctr-after.png";

export default function Cpl() {
  return (
    <CaseLayout
      title="$13 → $6 per lead"
      meta="Paid social · US market · under one month"
      lead="I reduced the cost per lead from $13 to $6 in under a month for a US-based campaign by restructuring ad targeting, optimizing creative strategy and using multi-level audience segmentation."
    >
      <section>
        <h2>What I did</h2>
        <ul>
          <li>Separated ad sets for the US and Europe to analyse performance independently.</li>
          <li>
            Found a large cost difference between the two, with the US significantly more expensive
            — which made it the first priority for optimization.
          </li>
          <li>
            Developed a multi-level ad strategy: traffic campaigns to drive visitors, since the
            pixel had low traffic and could not collect a lookalike audience; then lookalike
            audiences once enough traffic was gathered.
          </li>
          <li>
            Customized creatives for each audience instead of using the same ads for everyone —
            visuals and messaging tailored to each segment.
          </li>
          <li>Developed more precise creatives addressing key pain points.</li>
        </ul>
      </section>

      <section>
        <h2>Results</h2>
        <ul className="case__metrics">
          <li>
            <b>$13.23 → $6.82</b> cost per lead, US
          </li>
          <li>
            <b>3.01% → 4.15%</b> click-through rate
          </li>
          <li>
            <b>$53 → $40</b> cost per 1,000 impressions
          </li>
        </ul>
      </section>

      {/* Order and captions come from the source: four screenshots in a row —
          cost per lead before and after, then CTR before and after. */}
      <CaseFigure
        src={costPerLeadBefore}
        alt="Ads manager, breakdown by country, December 2024: the United States row shows $13.23 cost per lead form submission."
        label="Initial results — cost per lead in US $13.23"
      />
      <CaseFigure
        src={costPerLeadAfter}
        alt="Ads manager, breakdown by country, January–February 2025: the United States row shows $6.82 cost per quote request."
        label="Results after optimization — cost per lead in US $6.82"
      />
      <CaseFigure
        src={ctrBefore}
        alt="Ads manager, single ad row: CTR 3.01%, CPC $1.79, CPM $53.95."
        label="Initial results — CTR 3.01%"
      />
      <CaseFigure
        src={ctrAfter}
        alt="Ads manager, single ad row: CTR 4.15%, CPC $0.97, CPM $40.23."
        label="Results after optimization — CTR 4.15%"
      />
    </CaseLayout>
  );
}
