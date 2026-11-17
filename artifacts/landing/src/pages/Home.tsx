import { Link } from "wouter";
import Approach from "@/components/site/Approach";

type Service = { name: string; text: string };

const SERVICES: Service[] = [
  {
    name: "Marketing Architecture & Strategy",
    text: "We design marketing as a system — aligning positioning, channels, customer journeys, processes, and resources around a clear business objective.",
  },
  {
    name: "Brand Positioning",
    text: "We define how your brand should be understood, what it should stand for, and how to communicate its value clearly in the market.",
  },
  {
    name: "Growth & Acquisition",
    text: "We build acquisition strategies, funnels, experiments, and channel systems designed to create sustainable, measurable growth.",
  },
  {
    name: "Content Marketing",
    text: "We develop content strategies and systems that connect business goals with useful, relevant communication across the right channels.",
  },
  {
    name: "Websites",
    text: "We create marketing websites and landing pages built around clear positioning, strong messaging, user experience, and conversion.",
  },
  {
    name: "AI Marketing Automation",
    text: "We design AI-powered workflows and automations that improve marketing research, content production, lead handling, reporting, and day-to-day operations.",
  },
];

type Tile = { href: string; plane: string; size: string; icon: string; title: string };

const CASES: Tile[] = [
  {
    href: "/cases/audience",
    plane: "plane--clear",
    size: "cases__tile--wide",
    icon: "icon--target",
    title: "Cutting off the non-target audience",
  },
  {
    href: "/cases/saas",
    plane: "plane--mid",
    size: "cases__tile--tall",
    icon: "icon--loop",
    title: "SaaS profitability forecast",
  },
  {
    href: "/cases/cpl",
    plane: "plane--light",
    size: "cases__tile--small",
    icon: "icon--funnel",
    title: "$13 → $6 per lead",
  },
  {
    href: "/cases/hypotheses",
    plane: "plane--deep",
    size: "cases__tile--small",
    icon: "icon--nodes",
    title: "Ad hypothesis system",
  },
  {
    href: "/cases/narrative",
    plane: "plane--clear",
    size: "cases__tile--wide",
    icon: "icon--flow",
    title: "Revenue per customer ×2.3",
  },
  {
    href: "/cases/artist-personality-into-design-system",
    plane: "plane--mid",
    size: "cases__tile--wide",
    icon: "icon--nodes",
    title: "Artist personality into design system: brand strategy & web design",
  },
];

export default function Home() {
  return (
    <div className="hero-wrap">
      <main>
        <section className="hero-block">
          <div className="badge-system">
            <div className="pulse"></div>
            <span className="label">Marketing as a system</span>
          </div>
          {/* The non-breaking spaces are deliberate: the line breaks in the
              heading depend on them. */}
          <h1 className="hero-title">
            {"Performance is a\u00A0property of\u00A0the\u00A0whole system."}
          </h1>
          <p className="hero-subtitle">
            We design and change the conditions under which the desired behavior of the system
            becomes possible. We apply cross-disciplinary fundamental knowledge to marketing
            challenges.
          </p>
          <div>
            <a href="#cases" className="btn-systemic">
              View Cases
            </a>
          </div>
        </section>
      </main>

      <div className="plane plane--clear" id="system">
        <h2 className="plane__title">System</h2>
        <p className="plane__body">
          Marketing is simultaneously a system, an information flow, a meaning-making process, and
          a human interaction with all the emotions and moods that come with it. No single lens can
          explain all of it, so the way we analyze a marketing problem depends on the nature of the
          problem itself. What appears to be the issue is often only where it becomes visible;
          before deciding what to change, we look for the conditions that are producing it.
        </p>
      </div>

      <section className="text-block">
        <h2>Matter</h2>
        <p>
          Behind every visible marketing outcome is a field of forces and relationships that
          usually remains unseen. We give those forces form — turning marketing from an abstraction
          into something tangible enough to see, trace, and work with.
        </p>
      </section>

      <Approach id="foundation" />

      <section className="services">
        <h2>Services</h2>
        <div className="services__list">
          {SERVICES.map((service) => (
            <div className="services__item" key={service.name}>
              <h3 className="display services__name">{service.name}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cases" id="cases">
        <h2>Cases</h2>
        <div className="cases__grid">
          {CASES.map((tile) => (
            <Link
              key={tile.href}
              className={`plane ${tile.plane} cases__tile ${tile.size}`}
              href={tile.href}
            >
              <span className={`icon ${tile.icon}`}></span>
              <h3 className="display cases__title">{tile.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
