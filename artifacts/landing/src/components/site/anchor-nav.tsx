import { useLocation } from "wouter";
import type { MouseEvent, ReactNode } from "react";

/** Переход на главную к определённому блоку — без перезагрузки страницы.
 *
 *  Обычная ссылка вида `/#cases` заставляет браузер загрузить страницу заново.
 *  Здесь вместо этого роутер меняет адрес, а нужный блок запоминается тут же и
 *  забирается сбросом прокрутки в App: он прокручивает не наверх, а к блоку.
 *  Если блока на странице нет (пункты меню пока ведут в никуда), прокрутка
 *  уходит наверх, как при обычном переходе. */

let pending: string | null = null;

export function takeAnchor(): string | null {
  const value = pending;
  pending = null;
  return value;
}

type Props = {
  anchor: string;
  className?: string;
  children: ReactNode;
};

export default function AnchorLink({ anchor, className, children }: Props) {
  const [, setLocation] = useLocation();
  const href = `${import.meta.env.BASE_URL}#${anchor}`;

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    // Ctrl/Cmd-клик и средняя кнопка должны открывать вкладку, как обычно.
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    // Блок уже на этой странице — просто прокручиваем к нему. Через роутер
    // тут не выйдет: адрес не меняется, значит и прокрутка не сработает.
    const here = document.getElementById(anchor);
    if (here) {
      here.scrollIntoView();
      return;
    }

    pending = anchor;
    setLocation("/");
  }

  return (
    <a className={className} href={href} onClick={onClick}>
      {children}
    </a>
  );
}
