import { useLocation } from "wouter";
import type { MouseEvent, ReactNode } from "react";

/** Navigation to a specific block on the home page — without a page reload.
 *
 *  A plain `/#cases` link makes the browser load the page again. Here the
 *  router changes the address instead, the target block is remembered right
 *  here, and the scroll reset in App picks it up: it scrolls to the block
 *  rather than to the top. The hash is kept in the address bar so the URL can
 *  be copied and shared. */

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
    // Ctrl/Cmd-click and the middle button must open a tab, as usual.
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    // The block is already on this page — update the URL and scroll to it.
    // The router is no help here because the route itself does not change.
    const here = document.getElementById(anchor);
    if (here) {
      window.history.pushState(null, "", href);
      here.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    pending = anchor;
    // Navigate to the home route with the hash intact. ScrollToTop consumes
    // the pending anchor after Home has rendered.
    setLocation(href);
  }

  return (
    <a className={className} href={href} onClick={onClick}>
      {children}
    </a>
  );
}
