import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";
import taskAndResults from "@assets/cases/narrative/task-and-results.jpg";
import beforeAfter from "@assets/cases/narrative/website-narrative-before-after.png";

export default function Narrative() {
  return (
    <CaseLayout
      title="Revenue per customer ×2.3"
      meta="Positioning · website narrative · Israel"
      lead="Refining the positioning and website content of a custom kitchen manufacturer to increase the average transaction value and overall revenue."
    >
      {/* In the source this image opens the material, ahead of the task text. */}
      <CaseFigure
        src={taskAndResults}
        alt="Task and results summary: refine the website content to increase the average transaction value and overall revenue; ×2.3 monthly average revenue, ×1.6 average revenue per user, 8% less lost leads."
      />

      <section>
        <h2>Solution</h2>
        <p>
          I restructured the website and revamped the tone of voice to create a more conversational
          experience, aligned with the founders’ own style, so the site reflects the way they
          actually talk to clients. The content was made precise and concrete by removing generic
          phrases.
        </p>
      </section>

      <section>
        <h2>Results</h2>
        <ul className="case__metrics">
          <li>
            <b>×2.3</b> monthly average revenue
          </li>
          <li>
            <b>×1.6</b> average revenue per user, from $8,800 to $14,700
          </li>
          <li>
            <b>−8%</b> lost leads
          </li>
        </ul>
        <p>
          The last figure is worth noting given the escalation of conflict in Israel, which caused
          industry-wide sales freezes.
        </p>
      </section>

      <section>
        <h2>What I did and why</h2>
        <ul>
          <li>
            <span className="case__term">Analysed the founders.</span> Much of the communication
            with clients is personal, so the tone of voice and business style had to stay close to
            the founders’ own.
          </li>
          <li>
            <span className="case__term">Analysed the audience’s communication style.</span> The
            business is in Israel, with local nuances in communication, timing for closing deals,
            signs of professionalism and taboos.
          </li>
          <li>
            <span className="case__term">Analysed pain points.</span> Similar companies write about
            unique furniture and innovative technologies, while in reality the technologies are much
            the same. I researched what people actually care about and was honest about it.
          </li>
          <li>
            <span className="case__term">Changed the structure.</span> The Hero’s Journey framework
            was used to map the customer journey: from not knowing the company, through challenges,
            to finding a mentor and solving the problem.
          </li>
          <li>
            <span className="case__term">Made CTAs specific.</span> Generic calls like “Submit a
            request” were replaced with contextually appropriate actions at each point.
          </li>
          <li>
            <span className="case__term">Broke several common practices.</span> Added anecdotes to
            establish rapport; moved photos of completed kitchens to the end and stated honestly
            that photography is not the company’s strong suit; minimized the amount of information.
          </li>
        </ul>
      </section>

      {/* In the source — after the results, before the note. */}
      <CaseFigure
        src={beforeAfter}
        alt="Website narrative, before and after: the old site listed services, reasons to choose the company, philosophy, pricing and team; the new one runs rapport, promise, founders, FAQ, testimonials, vision and a call to action."
      />

      <section>
        <h2>Note</h2>
        <p>
          I don’t speak Hebrew and translated the texts with the help of a language model;
          proofreading was on the client’s side.
        </p>
      </section>
    </CaseLayout>
  );
}
