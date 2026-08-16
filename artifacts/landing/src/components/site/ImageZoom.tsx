import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** An image that opens over the page when clicked.
 *
 *  The overlay is rendered through a portal into `body` rather than in place.
 *  The reason is technical: the figure panels carry `backdrop-filter`, and that
 *  makes an element the reference frame for everything positioned `fixed`
 *  inside it. An overlay inside the panel would attach to the panel instead of
 *  to the screen.
 *
 *  When enlarged, the image is shown at its true size: wide tables cannot be
 *  read otherwise. If it does not fit, the overlay scrolls. It is never
 *  stretched beyond the original. */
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

    // The page under the overlay must not scroll.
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
                {/* A click on the image itself does not close it: otherwise you
                    could not pan across a wide table without closing it by
                    accident. */}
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
