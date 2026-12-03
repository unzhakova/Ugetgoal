import { Fragment, type ReactNode } from "react";
import { Link } from "wouter";
import type { IconType } from "react-icons";
import { FaInstagram, FaLinkedin, FaOrcid, FaTelegram, FaThreads } from "react-icons/fa6";
import { SiSubstack } from "react-icons/si";
import ImageZoom from "@/components/site/ImageZoom";
import aiAgentStructure from "@assets/kate/ai-agent-structure.png";
import brainQuestionnaire1 from "@assets/kate/brain-balance-questionnaire-1.webp";
import brainQuestionnaire2 from "@assets/kate/brain-balance-questionnaire-2.webp";
import brainWheel from "@assets/kate/brain-wheel.webp";
import carouselAgentTeamStructure from "@assets/kate/carousel-agent-team-structure.png";
import clothingSketches from "@assets/kate/clothing-sketches.webp";
import drawing1 from "@assets/kate/drawing-1.webp";
import drawing2 from "@assets/kate/drawing-2.webp";
import drawing3 from "@assets/kate/drawing-3.webp";
import drawing4 from "@assets/kate/drawing-4.webp";
import ekaUnzhaWebsite from "@assets/kate/eka-unzha-website.png";
import kitchensAndDrumsWebsite from "@assets/kate/kitchens-and-drums-website.webp";
import muscleTrainingLog from "@assets/kate/muscle-training-log.webp";
import portrait from "@assets/kate/portrait.jpg";
import processExamResults from "@assets/kate/process-exam-results.webp";
import processPremisesConversion from "@assets/kate/process-premises-conversion.webp";
import tShirtDesign from "@assets/kate/t-shirt-design.webp";
import workoutLoggingRules from "@assets/kate/workout-logging-rules.webp";

/** A paragraph of a section: the first sentence is set in bold (`lead`,
 *  empty when nothing in the paragraph is bold; `leadHref` makes it a
 *  link to another site), the rest follows in
 *  regular weight (`rest`). `inlineLinks` turn phrases inside `rest` into
 *  links: each phrase has to occur in `rest` exactly as written, and the
 *  phrases are listed in the order they occur. `links` are web addresses
 *  listed under the paragraph, one per line, shown exactly as written
 *  here. `images` stand in one row under the paragraph and
 *  open larger on click, as in cases; with `topOnly` the small image shows
 *  only the first screen of a long page screenshot, and the enlarged one
 *  shows all of it. */
type InlineLink = { phrase: string; href: string };
type RowImage = { src: string; alt: string; topOnly?: boolean };
type Paragraph = {
  lead: string;
  leadHref?: string;
  rest: string;
  inlineLinks?: InlineLink[];
  links?: string[];
  images?: RowImage[];
};
type Section = { title: string; paragraphs: Paragraph[] };

const SECTIONS: Section[] = [
  {
    title: "Business",
    paragraphs: [
      {
        lead: "Cold outreach.",
        rest: "I reached out to all 11 Formula 1 teams to make a documentary story, got replies from three, and discussed a collaboration with McLaren. I reached out with my own research on pregabalin for autism symptoms to 15 of the world's top professors in this field, and one of them is now my co-author on a paper we are submitting. I reached out to The Voice in Moscow and became the show's only backstage photographer.",
      },
      {
        lead: "Product-market fit testing.",
        rest: "I tested demand for a speaking club in Bangkok, spent $100 and one month on it, and got three fully booked events every week. I tested demand for a specific pain point within a specific audience on Threads, spent 30 minutes writing three posts, and got over 200K views in a few days.",
        inlineLinks: [
          {
            phrase: "demand for a specific pain point",
            href: "https://www.threads.com/share/_7qD0CBFx",
          },
        ],
      },
      {
        lead: "Business process optimization.",
        rest: "I built a hiring framework that scores candidates through an online questionnaire, applied it in more than five companies, and every time the first shortlisted candidate was hired. I mapped as-is and to-be processes for government services.",
        inlineLinks: [
          {
            phrase: "a hiring framework",
            href: "/cases/hiring-approach-based-on-multi-criteria-decision-making",
          },
        ],
        images: [
          {
            src: processPremisesConversion,
            alt: "Process diagram in Russian for converting residential premises to non-residential and back, with lanes for the applicant, the authority, and two registries",
          },
          {
            src: processExamResults,
            alt: "Process diagram in Russian for getting exam results, with lanes for the applicant, the public services portal, the federal registry, and the regional database",
          },
        ],
      },
      {
        lead: "Live event management.",
        rest: "I organized up to 28 concerts per month and coordinated artists, technical crews, and event logistics.",
      },
      {
        lead: "Direct response marketing.",
        rest: "I doubled revenue per customer for a custom kitchen company in Israel by rewriting only the website copy. I reduced the cost per lead from $13 to $6 in under a month for a US company.",
        inlineLinks: [
          {
            phrase: "doubled revenue per customer",
            href: "/cases/narrative",
          },
          {
            phrase: "from $13 to $6",
            href: "/cases/cpl",
          },
        ],
      },
      {
        lead: "AI automation.",
        rest: "I used AI to narrow over 300,000 possible audience segments down to the top 10, created content for each of them, and helped double the number of leads from Google Ads for a custom kitchen company in Israel. I built an 11-step AI agent that writes SEO content and verifies its adaptation to different countries. I automated the recording of over 50 data points per training session for my research on physical adaptation.",
        images: [
          {
            src: aiAgentStructure,
            alt: "Folder structure of the AI content agent: 11 pipeline steps, rule sets, company information, and target audiences for three countries",
          },
          {
            src: carouselAgentTeamStructure,
            alt: "Folder structure of the carousel agent team: workflow, agents in work order with three checking gates, shared knowledge, and final content",
          },
          {
            src: workoutLoggingRules,
            alt: "Rules for logging workouts: how to find the workout row, record exercise results, and add comments",
          },
          {
            src: muscleTrainingLog,
            alt: "Muscle training log spreadsheet: one row per workout, with columns for the state before, during, and after training",
          },
        ],
      },
      {
        lead: "Entrepreneurship.",
        rest: "I built websites for government bodies and both managed the clients and developed the sites. I co-owned a photo studio, where I managed the property and once met security guards armed with assault rifles in the middle of the night because the alarm had gone off. I ran a marketing agency in Moscow, hired teams there, and had the Moscow Youth Department as a client. I also tested a streetwear line with a trial batch of sweatshirts.",
      },
      {
        lead: "Brand Strategy.",
        rest: "I created the brand and website for my documentary photography, turning the deconstruction of avant-garde fashion into a design system where hand-drawn triangles replace the standard rectangular grid. I built the full brand strategy for a custom kitchen company in Israel, including visual identity, positioning, website design, and tone of voice, making the founder the center not only of the physical business but of its online presence as well. I built the positioning and early traction strategy for a US FemTech startup, and it raised angel investment.",
        inlineLinks: [
          {
            phrase: "the brand and website",
            href: "/cases/artist-personality-into-design-system",
          },
        ],
        images: [
          {
            src: ekaUnzhaWebsite,
            alt: "Eka Unzha documentary photography website: black-and-white photos in triangles joined by a broken line",
          },
          {
            src: kitchensAndDrumsWebsite,
            alt: "Kitchens & Drums website in Russian, from the first screen to the two brothers who run the business",
            topOnly: true,
          },
        ],
      },
      {
        lead: "",
        rest: "Here are more websites I've worked on:",
        links: [
          "навыкбыть.рф",
          "https://eunoiaknowya.replit.app/",
          "https://unzhakova.ugetgoal.com/",
          "https://kitchensanddrums.co.il/",
          "https://virtual-immersion.replit.app/",
          "https://mas.ugetgoal.com/",
        ],
      },
    ],
  },
  {
    title: "Research",
    paragraphs: [
      {
        lead: "Medication self-experiment.",
        rest: "I conducted a self-experiment to investigate the effects of pregabalin on my own autism symptoms. I used systems analysis to identify pregabalin as a potential medication, tested the hypothesis on myself, and am now working on a paper with a researcher in this field.",
      },
      {
        lead: "Exercise self-experiment.",
        rest: "I designed a self-experiment to study how the body adapts to physical training with POTS (postural orthostatic tachycardia syndrome). I log over 50 data points across five time points and analyze which changes trigger or alleviate noticeable orthostatic symptoms.",
      },
      {
        lead: "Public service evaluation.",
        rest: "I designed a system of 52 indicators for public service centers, and the Ministry has used it to publish a national ranking four times a year since.",
        inlineLinks: [
          {
            phrase: "a system of 52 indicators",
            href: "/cases/national-performance-measurement-framework",
          },
        ],
      },
      {
        lead: "Policy research.",
        rest: "I led a government-commissioned study of 20 government services across regions, and the Ministry adopted its methodology as the basis for federal policy on digitalizing public services.",
        inlineLinks: [
          {
            phrase: "study of 20 government services across regions",
            href: "/cases/federal-digital-services-integration",
          },
        ],
      },
      {
        lead: "Teaching.",
        rest: "I gave lectures on critical thinking to medical students and university staff.",
      },
    ],
  },
  {
    title: "Frameworks I developed",
    paragraphs: [
      {
        lead: "The Hero's Journey for website copy.",
        rest: "I borrowed a method from scriptwriting to structure commercial websites. I treat the customer as the main character and build the website around what needs to happen inside that character as the story progresses.",
        inlineLinks: [
          {
            phrase: "I borrowed a method from scriptwriting to structure commercial websites",
            href: "/cases/narrative",
          },
        ],
      },
      {
        lead: "Multi-criteria decision-making for hiring.",
        rest: "I used mathematical methods to turn managers' expectations of an employee into a set of measurable criteria.",
        inlineLinks: [
          {
            phrase: "mathematical methods to turn managers' expectations",
            href: "/cases/hiring-approach-based-on-multi-criteria-decision-making",
          },
        ],
      },
      {
        lead: "Brain Wheel for self-assessment.",
        rest: "I developed a framework that assesses 16 brain functions, from working memory to emotional regulation, by how well each one works and how quickly it gets tired. This helps tell a weak function from one that simply runs out of energy. I turned it into a 96-item questionnaire and a wheel for mapping the results. I ran a paid workshop on it in Thailand.",
        images: [
          {
            src: brainQuestionnaire1,
            alt: "Brain balance questionnaire, page 1: strength and resilience checklists for eight brain functions, from word meaning to motor coordination",
          },
          {
            src: brainQuestionnaire2,
            alt: "Brain balance questionnaire, page 2: strength and resilience checklists for eight brain functions, from emotional regulation to executive functions",
          },
          {
            src: brainWheel,
            alt: "Brain Wheel: a blank radar chart with 16 brain functions for mapping the questionnaire results",
          },
        ],
      },
    ],
  },
  {
    title: "Art",
    paragraphs: [
      {
        lead: "Documentary photography.",
        leadHref: "https://unzhakova.ugetgoal.com/artist-statement",
        rest: "I was the only backstage photographer for The Voice in Moscow. My photos have been published by JUNGLE and The Cardigans. I photographed Porsche Cup Brazil, exhibited my work at ArtWhoArt in Moscow, and covered ten seasons of Mercedes-Benz Fashion Week.",
        inlineLinks: [
          {
            phrase: "Porsche Cup Brazil",
            href: "https://unzhakova.ugetgoal.com/stories/porsche-cup-brazil",
          },
        ],
      },
      {
        lead: "Personal art.",
        rest: "I work with drawing, self-portraiture, and clothing as a form of artistic statement.",
        images: [
          {
            src: drawing1,
            alt: "Ink drawing up close: small triangles and polygons filled with fine parallel lines",
          },
          {
            src: drawing2,
            alt: "Ink drawing up close: large triangles filled with parallel lines running in different directions",
          },
          {
            src: drawing3,
            alt: "Ink drawing of hatched triangles on a sheet of paper, crossed by a diagonal shadow",
          },
          {
            src: drawing4,
            alt: "Ink drawing of hatched triangles on a tiled floor among blank sheets, with a bottle of ink and a glass pen",
          },
          {
            src: clothingSketches,
            alt: "Pen sketches of clothing: T-shirts with letters and triangle patterns, trousers, and a sweatshirt with the words Just judge me",
          },
          {
            src: tShirtDesign,
            alt: "Black V-neck T-shirt with a white pattern of triangles filled with parallel lines",
          },
        ],
      },
    ],
  },
];

/** Profiles shown as icons in the Get in touch block. Font Awesome has no
 *  Substack mark, so that one comes from Simple Icons. */
type Profile = { name: string; href: string; Icon: IconType };

const PROFILES: Profile[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/unzhakova/", Icon: FaLinkedin },
  { name: "Substack", href: "https://triangularbrain.substack.com/", Icon: SiSubstack },
  { name: "Threads", href: "https://www.threads.com/@k_unzhakova", Icon: FaThreads },
  { name: "Instagram", href: "https://www.instagram.com/k_unzhakova/", Icon: FaInstagram },
  { name: "Telegram", href: "https://t.me/unzhakova", Icon: FaTelegram },
  { name: "ORCID", href: "https://orcid.org/0009-0008-3415-4581", Icon: FaOrcid },
];

/** The contact address is assembled at render time, as in the site footer:
 *  the source text carries neither an @ sign nor the link scheme, so an
 *  address harvester has nothing to catch. */
const CONTACT_BOX = "kate";
const CONTACT_HOST = "ugetgoal.com";

/** An address written without a scheme would be treated as a path on this
 *  site, so the scheme is added. */
function toHref(address: string) {
  return address.startsWith("https://") ? address : `https://${address}`;
}

/** Splits the text at the linked phrases and puts a link in place of each.
 *  A path on this site goes through the router, without a page reload; a
 *  full address is an ordinary link. */
function withLinks(text: string, inlineLinks: InlineLink[] = []) {
  const parts: ReactNode[] = [];
  let tail = text;

  for (const { phrase, href } of inlineLinks) {
    const start = tail.indexOf(phrase);
    if (start === -1) continue;
    parts.push(
      tail.slice(0, start),
      href.startsWith("/") ? (
        <Link key={href} href={href}>
          {phrase}
        </Link>
      ) : (
        <a key={href} href={href}>
          {phrase}
        </a>
      ),
    );
    tail = tail.slice(start + phrase.length);
  }

  return [...parts, tail];
}

/** The /kate page. The site header (wordmark, menu and button) is not
 *  rendered here at all (see SiteHeader).
 *
 *  Newspaper layout: everything sits in one block of fixed width. The name
 *  spans the full width; below it, two columns — the lead and the body text
 *  on the left, the photo on the right. The sections below the header sit
 *  in the same `.kate` block, so they share its width. */
export default function Kate() {
  const contactAddress = CONTACT_BOX + String.fromCharCode(64) + CONTACT_HOST;

  return (
    <main className="kate">
      <header className="kate-head">
        <h1 className="kate-head__name">Kate Unzhakova</h1>

        <div className="kate-head__text">
          <p className="kate-head__lead">
            Outlier, systems analyst, <span className="kate-head__nowrap">self-experimenter</span>,
            strategist, artist.
          </p>

          <div className="kate-head__body">
            <p>
              I see the whole system. I'm not afraid to borrow methods from other fields. I ask a
              lot of annoying questions to understand the differences between things that seem
              similar. I grew up poor, so I learned to make things happen with whatever resources I
              had (<span lang="ru">голь на выдумки хитра</span>).
            </p>
            <p>
              I work in marketing, business analysis, project management, R&amp;D, and visual
              identity. Next, I want to go deeper into academia or into other kinds of analysis,
              like investment analysis.
            </p>
            <p>
              Outside my fields, I've won a few legal disputes without a lawyer's help.
            </p>
          </div>
        </div>

        <img
          className="kate-head__photo"
          src={portrait}
          alt="Kate Unzhakova in front of shelves of preserved brain specimens"
          width={1000}
          height={1202}
        />
      </header>

      {SECTIONS.map((section) => (
        <section className="kate-section" key={section.title}>
          <h2 className="kate-section__title">{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <Fragment key={paragraph.lead || paragraph.rest}>
              <p>
                {paragraph.lead && (
                  <strong>
                    {paragraph.leadHref ? (
                      <a href={paragraph.leadHref}>{paragraph.lead}</a>
                    ) : (
                      paragraph.lead
                    )}
                  </strong>
                )}
                {paragraph.lead && paragraph.rest && " "}
                {withLinks(paragraph.rest, paragraph.inlineLinks)}
              </p>
              {paragraph.links && (
                <ul className="kate-links">
                  {paragraph.links.map((address) => (
                    <li key={address}>
                      <a href={toHref(address)}>{address}</a>
                    </li>
                  ))}
                </ul>
              )}
              {paragraph.images && (
                <div className="kate-images">
                  {paragraph.images.map((image) => (
                    <div
                      key={image.src}
                      className={image.topOnly ? "kate-images__item--top" : undefined}
                    >
                      <ImageZoom src={image.src} alt={image.alt} gallery={paragraph.images} />
                    </div>
                  ))}
                </div>
              )}
            </Fragment>
          ))}
        </section>
      ))}

      <section className="kate-section">
        <h2 className="kate-section__title">Get in touch</h2>
        <p>
          If you'd like to know more about any of the projects, experiments, or results described
          above, I'm happy to share further details.
        </p>
        <p>
          Email me directly at{" "}
          <a href={"mail" + "to:" + contactAddress}>{contactAddress}</a>.
        </p>
        <ul className="kate-profiles">
          {PROFILES.map(({ name, href, Icon }) => (
            <li key={name}>
              <a href={href} aria-label={name} title={name}>
                <Icon aria-hidden="true" focusable="false" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
