import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** Картинка, которая по клику открывается поверх страницы.
 *
 *  Наложение рисуется порталом в `body`, а не на месте. Причина техническая:
 *  у плашек стоит `backdrop-filter`, а он делает элемент точкой отсчёта для
 *  всего, что внутри позиционировано `fixed`. Наложение внутри плашки прижалось
 *  бы к ней, а не к экрану.
 *
 *  В увеличенном виде картинка показывается в своём настоящем размере: широкие
 *  таблицы иначе не прочитать. Если она не влезает — наложение прокручивается.
 *  Больше оригинала не растягивается никогда. */
type Props = { src: string; alt?: string };

export default function ImageZoom({ src, alt }: Props) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    // Страница под наложением не должна прокручиваться.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="case__figure-zoom"
        onClick={() => setOpen(true)}
        aria-label={alt ? `Open larger: ${alt}` : "Open larger"}
      >
        <img src={src} alt={alt} />
      </button>

      {open
        ? createPortal(
            <div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={alt ?? "Image"}
              onClick={close}
            >
              <button
                ref={closeButton}
                type="button"
                className="lightbox__close"
                onClick={close}
                aria-label="Close"
              >
                ×
              </button>
              <div className="lightbox__scroll">
                {/* Клик по самой картинке не закрывает: иначе не поводить по
                    широкой таблице, не закрыв её случайно. */}
                <img
                  className="lightbox__image"
                  src={src}
                  alt={alt}
                  onClick={(event) => event.stopPropagation()}
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
