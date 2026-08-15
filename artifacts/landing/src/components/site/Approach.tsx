import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/** Вкладки блока Approach.
 *
 *  В макете этим занимался скрипт, который сам искал элементы и правил им
 *  атрибуты. В React разметкой распоряжается сам React, поэтому выбранная
 *  вкладка держится в состоянии, а `aria-selected` и `aria-hidden` из него
 *  выводятся. Имена атрибутов оставлены прежними — стили завязаны именно на
 *  них, и CSS переносить не пришлось. */

type Pane = { id: string; label: string; body: ReactNode };

const PANES: Pane[] = [
  {
    id: "intellectual",
    label: "Intellectual",
    body: (
      <>
        <p>We apply cross-disciplinary fundamental knowledge to marketing challenges:</p>
        <ul>
          <li>
            <span className="tabs__term">Systems theory</span> — relationships between elements
            and the behavior of the whole.
          </li>
          <li>
            <span className="tabs__term">Cybernetics</span> — control, feedback, and changes in a
            system’s state.
          </li>
          <li>
            <span className="tabs__term">IF–THEN logic</span> — the relationship between
            conditions, changes, and their consequences.
          </li>
          <li>
            <span className="tabs__term">Network theory</span> — connections, network structure,
            and propagation through networks.
          </li>
          <li>
            <span className="tabs__term">Communication theory</span> — the transmission of
            information between people, objects, and systems.
          </li>
          <li>
            <span className="tabs__term">Physics</span> — forces, constraints, flows, and causal
            interactions.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cross-cultural",
    label: "Cross-cultural",
    body: (
      <>
        <p>
          Our founder has lived in very different parts of the world — the US, Thailand, Israel,
          Brazil, Turkey, and Eastern Europe — and experienced first-hand how differently people
          communicate, build trust, read context, interpret meaning, and respond to persuasion.
        </p>
        <p>
          Marketing is communication, and communication never happens outside of culture. We don’t
          assume that one market’s logic, conventions, or definitions of “obvious” are universal.
        </p>
      </>
    ),
  },
  {
    id: "philosophical",
    label: "Philosophical",
    body: (
      <>
        Because our core approach is algorithmic, our name is written in object-oriented
        programming syntax: <code>U.get(Goal)</code>. We stripped away conversational English to
        leave only the execution command. <code>U</code> is the active system (you).{" "}
        <code>.get()</code> is the execution method. <code>Goal</code> is the parameter you input.
        You define the target variable; we provide the operational framework to ensure the
        algorithm compiles and delivers the result.
      </>
    ),
  },
];

export default function Approach({ id }: { id?: string }) {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + PANES.length) % PANES.length;
    setSelected(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="tabs" id={id}>
      <div
        className="tabs__list"
        role="tablist"
        aria-orientation="vertical"
        aria-label="Approach"
      >
        {PANES.map((pane, index) => (
          <button
            key={pane.id}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            className="tabs__tab"
            role="tab"
            id={`tab-${pane.id}`}
            aria-controls={`pane-${pane.id}`}
            aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span className="tabs__dot"></span>
            {pane.label}
          </button>
        ))}
      </div>

      <div className="plane plane--clear tabs__plane">
        {PANES.map((pane, index) => (
          <div
            key={pane.id}
            className="tabs__text"
            role="tabpanel"
            id={`pane-${pane.id}`}
            aria-labelledby={`tab-${pane.id}`}
            aria-hidden={index !== selected}
          >
            {pane.body}
          </div>
        ))}
      </div>
    </section>
  );
}
