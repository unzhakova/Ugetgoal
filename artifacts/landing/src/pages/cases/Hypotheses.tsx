import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";
import hypothesisTree from "@assets/cases/hypotheses/hypothesis-tree.png";

export default function Hypotheses() {
  return (
    <CaseLayout
      title="Ad hypothesis system"
      meta="Marketing strategist · early-stage luxury natural perfume brand, US"
      lead="For D2C brands, guessing what ad creatives will work is an expensive gamble. This project replaced “gut feeling” with a structured framework to generate, track and test ad hypotheses — a predictable way to find what captures attention before investing in scaling."
    >
      <section>
        <h2>The strategy: a logical creative tree</h2>
        <p>
          I built a structured ad hypothesis system to identify which audience–product–message
          combinations were worth testing before investing in polished creative production. A
          systems approach surfaces directions that instinct alone would miss: the logical tree
          comes first, each level derived from the one above it, and creative production comes after
          the tree, not before it.
        </p>
      </section>

      <section>
        <h2>The five-step system</h2>
        <ul>
          <li>
            <span className="case__term">Audience segment</span> — the segment we will create ads
            for.
          </li>
          <li>
            <span className="case__term">Product</span> — what we promote to that segment. At this
            point we have a {"segment\u00A0+\u00A0product"} pair.
          </li>
          <li>
            <span className="case__term">Value proposition category</span> — the high-level
            direction of value, not a specific benefit.
          </li>
          <li>
            <span className="case__term">Hook angle</span> — an idea that could make these people
            stop scrolling. Not wording yet.
          </li>
          <li>
            <span className="case__term">Narrative framing</span> — exactly how the hook is
            communicated: a life situation, a point of view, a storytelling angle.
          </li>
        </ul>
      </section>

      <section>
        <h2>Lean testing protocol</h2>
        <p>
          Selected directions were tested with simple static image-and-text ads. Basic creatives on
          purpose: the goal was not to test production quality but whether the hook could catch
          attention.
        </p>
        <p>
          Each creative ran to roughly 1,000 impressions, with CTR as the first signal. CTR does not
          prove the ad will convert, but it shows whether the audience reacts to the hook — enough
          to remove weak directions before spending more.
        </p>
      </section>

      <section>
        <h2>Outcome</h2>
        <ul className="case__metrics">
          <li>
            <b>5.95%</b> CTR — benchmark above 1%
          </li>
          <li>
            <b>$0.19</b> CPC — benchmark $0.77
          </li>
          <li>
            <b>$11.49</b> CPM — benchmark $12.78–$14.06
          </li>
          <li>
            <b>$0.20</b> cost per landing page view
          </li>
          <li>
            <b>96.9%</b> landing page view rate — benchmark 90%+
          </li>
        </ul>
        <p>
          The selected hooks generated attention efficiently, before any investment in polished
          creative production or larger campaign budgets.
        </p>
      </section>

      {/* In the source there is one image, at the very end, without a caption. */}
      <CaseFigure
        src={hypothesisTree}
        alt="The hypothesis tree as a table: each row is an audience segment, value proposition category, hook angle, narrative framing, trigger words and product."
      />
    </CaseLayout>
  );
}
