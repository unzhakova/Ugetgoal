import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";
import questionnaire from "@assets/cases/hiring/ideal-candidate-questionnaire.jpg";
import candidateScores from "@assets/cases/hiring/candidate-scores.png";

/** Reached by its address only: the case has no tile on the home page.
 *
 *  The source text has no section headings, so the sections here have none
 *  either. Its first sentence, which states the task, is the lead. */
export default function Hiring() {
  return (
    <CaseLayout
      title="Hiring Approach Based on Multi-Criteria Decision-Making"
      meta="Weighted criteria · indicators · questionnaire"
      lead="The task was to find a project manager for the marketing department who doesn’t necessarily have to be a marketer but is a strong organizer who can get things done."
    >
      <section>
        <p>
          After detailed discussions with department leaders, we created a list of criteria for the
          ideal candidate:
        </p>
        <ol>
          <li>
            <span className="case__term">Doer:</span> The primary attribute. Someone who acts and
            makes things happen.
          </li>
          <li>
            <span className="case__term">Logical Thinking:</span> Department leaders are logical and
            have engineering backgrounds; they want someone who can integrate quickly without
            needing much training.
          </li>
          <li>
            <span className="case__term">People Management:</span> Tasks involve finding and managing
            contractors, so understanding people management and aligning with ethical business
            practices and lean approaches is important.
          </li>
          <li>
            <span className="case__term">Problem-Solving Skills:</span> Includes independence and the
            ability to take responsibility, meaning someone who doesn’t need constant direction or
            approval. It’s better to make mistakes than to do nothing.
          </li>
        </ol>
        <p>When scoring candidates, these criteria are weighted as follows:</p>
        <ul>
          <li>
            <span className="case__term">Doer:</span> 4
          </li>
          <li>
            <span className="case__term">Problem-Solving Skills:</span> 3
          </li>
          <li>
            <span className="case__term">Logical Thinking:</span> 2
          </li>
          <li>
            <span className="case__term">People Management:</span> 1
          </li>
        </ul>
        <p>
          To accurately assess these criteria, we identified indicators for each and devised a
          detailed approach for scoring. More important criteria have multiple questions to evaluate
          from different perspectives, minimizing candidate biases about themselves.
        </p>
        <p>
          Here is the finalized questionnaire. Each question is linked to an indicator, which in turn
          is linked to a specific criterion.
        </p>
      </section>

      {/* Both images stand where the source text refers to them, without
          captions. */}
      <CaseFigure
        src={questionnaire}
        alt="Mind map of the ideal candidate: four criteria — doer, problem-solving skills, logical thinking and people management — branch into indicators, and each indicator into the questions candidates answer."
      />

      <section>
        <p>
          We gathered responses and calculated the results, which are shown in the picture below. For
          safety reasons, all personal data have been removed.
        </p>
        <p>
          The columns represent different indicators, each scored individually. The RESULT column
          shows the overall score, considering the weight of each criterion (each indicator has the
          corresponding criterion’s weight).
        </p>
      </section>

      <CaseFigure
        src={candidateScores}
        alt="Table of 25 numbered candidates with a score for each indicator and an overall result. Five results, from 90.20% to 97.06%, are highlighted in green; the others are yellow or red."
      />

      <section>
        <p>
          Department leaders selected one of the candidates from the green area and conducted an
          interview. They ultimately hired this candidate. Several months have passed, and the
          leaders are happy with the hire. This approach not only saves time for key managers by
          avoiding interviews with irrelevant candidates but also saves time and money by ensuring
          you work with people who meet your expectations.
        </p>
        <p>
          This streamlined method has proven to be effective and efficient, ensuring that we hire the
          right person for the job.
        </p>
      </section>
    </CaseLayout>
  );
}
