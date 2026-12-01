import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";
import premisesConversion from "@assets/cases/federal-services/premises-conversion-process.jpg";
import examResults from "@assets/cases/federal-services/exam-results-process.jpg";

/** Reached by its address only: the case has no tile on the home page. */
export default function FederalServices() {
  return (
    <CaseLayout
      title="Federal Digital Services Integration"
      meta="Field studies · comparative policy analysis · Target Operating Model"
    >
      <section>
        <h2>The Problem</h2>
        <p>
          A national public services portal needed to onboard regional public services, but each
          region had its own administrative law and workflows. The fragmentation made a uniform
          integration approach impossible.
        </p>
      </section>

      <section>
        <h2>What Was Done</h2>
        <ul>
          <li>
            Designed the full research architecture for a government-commissioned study covering 20
            public services across multiple regions
          </li>
          <li>
            Conducted cross-regional field studies with qualitative interviews of civil servants to
            map structural differences in service delivery
          </li>
          <li>
            Applied comparative policy analysis alongside legal scholars to operationalize
            regulatory constraints into formal service models
          </li>
          <li>
            Authored a “Target Operating Model” demonstrating how the portal could support regional
            variation through interoperable architectures and standardized administrative rules
          </li>
          <li>
            Authored a unified service description model and typical administrative regulation
            templates
          </li>
        </ul>
      </section>

      <section>
        <h2>Outcome</h2>
        <p>
          The methodology was formally presented to and adopted by the Ministry, directly shaping
          federal digitalization policy for public services.
        </p>
      </section>

      {/* Both images follow the whole text, without captions. */}
      <CaseFigure
        src={premisesConversion}
        alt="Process diagram in Russian: converting residential premises to non-residential and back, with lanes for the applicant, the public authority, the property register (Rosreestr) and the technical inventory bureau (BTI)."
      />
      <CaseFigure
        src={examResults}
        alt="Process diagram in Russian: getting final exam results, with lanes for the applicant, the hub on the national public services portal, the federal register and the regional database."
      />
    </CaseLayout>
  );
}
