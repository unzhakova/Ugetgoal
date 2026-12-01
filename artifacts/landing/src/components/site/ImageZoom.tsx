import { useEffect, useRef, useState, type TouchEvent } from "react";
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
 *  original.
 *
 *  With `gallery` — a list that includes this image — the enlarged view can be
 *  browsed through that list and no further: with the arrow buttons, the left
 *  and right keys, or a swipe. It stops at the first and the last image.
 *  Without `gallery` there is nothing to browse. */
type GalleryImage = { src: string; alt?: string };
type Props = GalleryImage & { gallery?: GalleryImage[] };

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/** A shorter horizontal movement of the finger is not a swipe. */
const SWIPE_DISTANCE = 50;

export default function ImageZoom({ src, alt, gallery }: Props) {
  const images = gallery ?? [{ src, alt }];
  const browsable = images.length > 1;
  const ownIndex = Math.max(
    0,
    images.findIndex((item) => item.src === src),
  );

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(ownIndex);
  const [actualSize, setActualSize] = useState(false);
  const [zoomable, setZoomable] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const current = images[index] ?? { src, alt };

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

  // At true size the left and right keys are left alone: they scroll the image.
  useEffect(() => {
    if (!open || !browsable || actualSize) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, browsable, actualSize, index]);

  function openOwn() {
    setIndex(ownIndex);
    setOpen(true);
  }

  function move(step: -1 | 1) {
    const next = index + step;
    if (next < 0 || next >= images.length) return;
    setIndex(next);
    setActualSize(false);
    setZoomable(false);
  }

  // Only a single finger on an unzoomed page can swipe: with pinch zoom the
  // same movement pans across the enlarged image.
  function onTouchStart(event: TouchEvent) {
    const pinched = (window.visualViewport?.scale ?? 1) > 1.01;
    const touch = event.touches[0];
    touchStart.current =
      browsable && !actualSize && !pinched && event.touches.length === 1
        ? { x: touch.clientX, y: touch.clientY }
        : null;
  }

  function onTouchEnd(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy)) return;
    move(dx < 0 ? 1 : -1);
  }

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
        onClick={openOwn}
        aria-label={alt ? `Open larger: ${alt}` : "Open larger"}
      >
        <img src={src} alt={alt} />
      </button>

      {open
        ? createPortal(
            <div
              className={browsable ? "lightbox lightbox--gallery" : "lightbox"}
              role="dialog"
              aria-modal="true"
              aria-label={current.alt ?? "Image"}
              onClick={close}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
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
              {browsable && (
                <>
                  <ArrowButton step={-1} disabled={index === 0} onMove={move} />
                  <ArrowButton step={1} disabled={index === images.length - 1} onMove={move} />
                </>
              )}
              <div className="lightbox__scroll">
                {/* A click on the image itself does not close it: otherwise you
                    could not pan across a wide table without closing it by
                    accident. */}
                <img
                  key={current.src}
                  ref={image}
                  className={imageClassName}
                  src={current.src}
                  alt={current.alt}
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

type ArrowProps = { step: -1 | 1; disabled: boolean; onMove: (step: -1 | 1) => void };

/** At the end of the list the button stays in place, dimmed, and still takes
 *  the click: otherwise one click too many would land on the overlay and close
 *  it. That is why it is `aria-disabled` rather than `disabled`. */
function ArrowButton({ step, disabled, onMove }: ArrowProps) {
  const back = step === -1;

  return (
    <button
      type="button"
      className={`lightbox__arrow ${back ? "lightbox__arrow--prev" : "lightbox__arrow--next"}`}
      aria-label={back ? "Previous image" : "Next image"}
      aria-disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onMove(step);
      }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d={back ? "M11.5 3 5.5 9l6 6" : "M6.5 3l6 6-6 6"} stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </button>
  );
}
