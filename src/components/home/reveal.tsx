"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fades its children up 16px as they scroll into view.
 *
 * Progressive: the server renders them visible, and only once the client has
 * seen that the block starts below the fold does it hide it (`data-reveal`,
 * styled in globals.css) to play the entrance. Without JavaScript, with
 * reduced motion, or for anything already on screen, nothing is hidden.
 * The attribute is set on the node directly, not through state, so React
 * never re-renders for it.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  /** Milliseconds — stagger siblings 60–80ms apart. */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.reveal = "armed";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.style.transitionDelay = `${delay}ms`;
        element.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      // Never leave a block hidden behind if this unmounts mid-wait.
      if (element.dataset.reveal === "armed") delete element.dataset.reveal;
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
