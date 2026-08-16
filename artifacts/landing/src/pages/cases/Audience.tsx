import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";
import marketersPerCompany from "@assets/cases/audience/marketers-per-company.png";
import revenuePerEmployee from "@assets/cases/audience/revenue-per-employee.png";
import segmentation from "@assets/cases/audience/segmentation-sales-navigator.jpg";

export default function Audience() {
  return (
    <CaseLayout
      title="Cutting off the non-target audience"
      meta="Segmentation · multi-criteria decision-making · B2B"
      lead="Targeting too broad an audience can lead to negative feedback and frustration, even to the conclusion that the product is bad and needed by nobody. This could be true — or the product may simply have been offered to the wrong people."
    >
      {/* In the source this image opens the material, ahead of the
          introductory paragraph. At the end it is only referred to in words. */}
      <CaseFigure
        src={segmentation}
        alt="Target audience segmentation based on Sales Navigator information: a revenue by headcount matrix marking low annual revenue, low headcount and low revenue per employee."
      />

      <section>
        <h2>The task</h2>
        <p>
          Show the exact case of using a multi-criteria decision-making approach to segment the
          audience. Sales Navigator was used for identifying businesses, so the criteria and
          indicators are adapted for that tool.
        </p>
      </section>

      <section>
        <h2>Product characteristics</h2>
        <ul>
          <li>
            <span className="case__term">Marketing, not sales</span> — 1-to-many, not 1-to-1.
          </li>
          <li>
            <span className="case__term">Work smarter, not harder</span> — the product increases
            efficiency.
          </li>
          <li>
            <span className="case__term">Strategic core expertise</span> — managing marketing
            effectively, not just performing tasks.
          </li>
          <li>
            <span className="case__term">Unconventional methods</span> — tends to suggest very new
            methods that could initially scare clients.
          </li>
        </ul>
      </section>

      <section>
        <h2>Decision-making factors</h2>
        <p>To make a positive decision about purchasing this product, the client should have:</p>
        <ul>
          <li>
            long-term focus — strategy is needed only for long-term results; in the survival stage
            people focus on tactics;
          </li>
          <li>a need to increase efficiency;</li>
          <li>an existing marketing team to execute efforts;</li>
          <li>
            a need to find new ways to organize marketing, not just use existing methods;
          </li>
          <li>high risk tolerance, to be able to consider unconventional ways.</li>
        </ul>
      </section>

      <section>
        <h2>Criteria for the target audience</h2>
        <p>Each decision-making factor is converted into a measurable criterion.</p>
        <ul>
          <li>
            <span className="case__term">Long-term focus.</span> Churchill and Lewis’s growth model
            outlines five stages of small business growth. The long-term perspective first occurs
            at the “Success” stage. In Sales Navigator that maps to annual revenue above $2.5M,
            headcount above 50, and headcount growth of 5–15% a year.
          </li>
        </ul>

        {/* In the source it sits here — under the paragraph about headcount and
            "fewer than one marketer per company". */}
        <CaseFigure
          src={marketersPerCompany}
          alt="Table: number of marketers and director-level marketers per company, by company headcount band."
        />

        <ul>
          <li>
            <span className="case__term">Need in marketing, not sales.</span> The proportion of
            marketing staff in the overall headcount: 10% and more is high, below 5% shows that
            marketing is probably not a major source of sales.
          </li>
          <li>
            <span className="case__term">Need to increase efficiency.</span> Not funded recently —
            companies in fast-growth stages prioritize growth over efficiency. Moderate or high
            revenue per employee: a low figure may indicate operational inefficiency or a
            labour-intensive model.
          </li>
        </ul>

        {/* In the source — immediately after the efficiency criterion. */}
        <CaseFigure
          src={revenuePerEmployee}
          alt="Table: revenue per employee across revenue and headcount bands, with the rejected combinations crossed out."
        />

        <ul>
          <li>
            <span className="case__term">High risk tolerance.</span> Depends on personal
            characteristics and on the amount of available resources: the more resources to cover a
            negative outcome, the higher the tolerance.
          </li>
          <li>
            <span className="case__term">Existing marketing staff.</span> A company with stable
            income can already generate leads, so it probably has the staff or the money to hire
            them.
          </li>
          <li>
            <span className="case__term">Need to find new ways.</span> Not the same as risk
            tolerance: one is the ability to handle unpredictability, the other is the desire to try
            new methods. Requires analysis of content, semantics and past decisions.
          </li>
        </ul>
      </section>

      <section>
        <h2>Limits</h2>
        <p>
          All these conclusions are only a basis for hypotheses and need to be checked: they are
          made from average information, and exact company data may differ.
        </p>
      </section>
    </CaseLayout>
  );
}
