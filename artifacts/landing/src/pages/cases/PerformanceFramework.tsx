import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";
import regionalAssessment from "@assets/cases/performance-framework/regional-assessment-map.jpg";

/** Reached by its address only: the case has no tile on the home page. */
export default function PerformanceFramework() {
  return (
    <CaseLayout
      title="National Performance Measurement Framework"
      meta="Multi-criteria optimization · business process documentation · federal monitoring system"
    >
      <section>
        <h2>The Problem</h2>
        <p>
          The Ministry needed a reliable, consistent method to evaluate hundreds of public service
          centers nationwide, but no standardized performance framework existed.
        </p>
      </section>

      <section>
        <h2>What Was Done</h2>
        <ul>
          <li>
            Designed a hierarchical performance measurement framework with 52 indicators across 16
            categories, enabling nationwide consistent evaluation against state-quality criteria
          </li>
          <li>
            Specified a multi-criteria optimization algorithm for aggregating results and detecting
            data errors
          </li>
          <li>
            Analyzed stakeholder information needs across central and regional authorities to design
            the architecture of a federal monitoring system’s reporting module
          </li>
          <li>
            Developed full business process documentation and algorithmic specifications formally
            adopted by the Ministry as the basis for building key system sections
          </li>
          <li>
            Served as a reviewer for a nationwide innovation competition, producing written
            assessments that selected winning projects recommended for country-wide replication
          </li>
        </ul>
      </section>

      <section>
        <h2>Outcome</h2>
        <p>
          The Ministry has used this framework to publish official nationwide performance rankings
          of public service centers four times per year since its adoption.
        </p>
      </section>

      {/* The image follows the whole text, without a caption. */}
      <CaseFigure
        src={regionalAssessment}
        alt="Mind map in Russian: a comprehensive assessment of a region’s support for small and medium-sized businesses, branching into criteria such as coverage, accessibility, timeliness, quality and effectiveness, and from there into indicators."
      />
    </CaseLayout>
  );
}
