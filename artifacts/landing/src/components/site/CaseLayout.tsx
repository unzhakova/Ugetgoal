import type { ReactNode } from "react";
import AnchorLink from "@/components/site/anchor-nav";
import ImageZoom from "@/components/site/ImageZoom";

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

/** Плашка под иллюстрацию. Без `src` остаётся заглушка с подписью — в макете
 *  такие же стоят там, где картинки ещё не готовы.
 *
 *  Картинка показывается целиком: ширина ограничена плашкой, высота считается
 *  по пропорции, обрезки нет. Больше своего размера не растягивается — иначе
 *  таблицы замылились бы. */
type FigureProps = { src?: string; alt?: string; label?: string };

export function CaseFigure({ src, alt, label }: FigureProps) {
  if (!src) {
    return (
      <div className="plane plane--clear case__figure">
        <div className="plane__label">{label}</div>
      </div>
    );
  }

  return (
    <figure className="plane plane--clear case__figure">
      <ImageZoom src={src} alt={alt} />
      {label ? (
        <figcaption className="plane__label case__figure-caption">{label}</figcaption>
      ) : null}
    </figure>
  );
}
