import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";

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

      <CaseFigure label="[ Initial results — cost per lead $13.23 ]" />
      <CaseFigure label="[ After optimization — cost per lead $6.82 ]" />
    </CaseLayout>
  );
}
