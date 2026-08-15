import type { ReactNode } from "react";
import AnchorLink from "@/components/site/anchor-nav";

/** Общая обвязка страницы кейса: обёртка, ссылка назад, заголовок, подзаголовок
 *  и лид. Дальше идёт содержание конкретного кейса.
 *
 *  «All cases» ведёт на главную к блоку с кейсами — роутером, без перезагрузки
 *  страницы. */

type Props = {
  title: ReactNode;
  meta: ReactNode;
  lead: ReactNode;
  children: ReactNode;
};

export default function CaseLayout({ title, meta, lead, children }: Props) {
  return (
    <div className="hero-wrap">
      <article className="case">
        <AnchorLink className="case__back" anchor="cases">
          ← All cases
        </AnchorLink>
        <h1 className="case__title">{title}</h1>
        <div className="case__meta">{meta}</div>
        <p className="case__lead">{lead}</p>
        {children}
      </article>
    </div>
  );
}

/** Плашка-заглушка под иллюстрацию — в макете такие же. */
export function CaseFigure({ label }: { label: string }) {
  return (
    <div className="plane plane--clear case__figure">
      <div className="plane__label">{label}</div>
    </div>
  );
}
