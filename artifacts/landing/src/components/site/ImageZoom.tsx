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
 *  When enlarged, the image first appears whole, fitted into the screen. With a
 *  mouse, a click on an image that had to be shrunk switches it to its true
 *  size, so small print in wide tables can be read; the overlay then scrolls,
 *  and another click fits it back. On a touch screen the image stays fitted and
 *  details are reached with the browser's own pinch zoom: at true size a phone
 *  would show only one corner of the image. It is never stretched beyond the
 *  original. */
type Props = { src: string; alt?: string };

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

export default function ImageZoom({ src, alt }: Props) {
  const [open, setOpen] = useState(false);
  const [actualSize, setActualSize] = useState(false);
  const [zoomable, setZoomable] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const image = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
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
    setActualSize(false);
    setZoomable(false);
    trigger.current?.focus();
  }

  // Switching to true size only makes sense when the fitted image is smaller
  // than the original, and only with a mouse.
  function measure() {
    const img = image.current;
    if (!img) return;
    const shrunk = img.naturalWidth > img.clientWidth + 1 || img.naturalHeight > img.clientHeight + 1;
    setZoomable(shrunk && window.matchMedia(FINE_POINTER).matches);
  }

  const imageClassName = [
    "lightbox__image",
    actualSize ? "lightbox__image--actual" : "",
    zoomable || actualSize ? "lightbox__image--zoomable" : "",
  ]
    .filter(Boolean)
    .join(" ");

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
                  ref={image}
                  className={imageClassName}
                  src={src}
                  alt={alt}
                  onLoad={measure}
                  onClick={(event) => {
                    event.stopPropagation();
                    if (zoomable || actualSize) setActualSize((value) => !value);
                  }}
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
