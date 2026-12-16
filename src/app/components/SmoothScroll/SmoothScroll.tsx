"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function SmoothScroll() {
  const pathname = usePathname();
  const isScrolling = useRef(false);
  const activeIndex = useRef(0);
  const rafId = useRef<number | null>(null);

  const sections = ["hero", "about", "options", "how-it-works", "products", "stats", "events", "webinar", "socialmedia", "faq", "contact", "footer"];

  // Custom animation function for homepage snapping
  const snapScrollTo = (container: HTMLElement, target: number, duration: number) => {
    const start = container.scrollTop;
    const change = target - start;
    let startTime: number | null = null;

    if (rafId.current) cancelAnimationFrame(rafId.current);

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const t = Math.min(progress / duration, 1);

      // Cubic ease-in-out curve
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      container.scrollTop = start + change * ease;

      if (progress < duration) {
        rafId.current = requestAnimationFrame(animate);
      } else {
        container.scrollTop = target;
        isScrolling.current = false;
        rafId.current = null;
      }
    };

    rafId.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    // Only run on the homepage
    if (pathname !== "/") {
      return;
    }

    // Disable JS scroll snapping assistant on mobile viewports (width <= 768px).
    // Mobile will use native CSS y-proximity snaps which allow free scrolling
    // and snap only when stopping near section boundaries.
    if (typeof window !== "undefined" && window.innerWidth <= 768) {
      return;
    }

    const container = document.querySelector(".page-scroll-container") as HTMLElement;
    if (!container) return;

    // Cleanup any running animation frame
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }

    isScrolling.current = false;

    const WHEEL_THRESHOLD = 50;

    // Wheel event listener for programmatic snap scroll
    const handleWheel = (e: WheelEvent) => {
      if (e.defaultPrevented) return;

      // Lock scroll inputs completely during active scroll transitions
      if (isScrolling.current) {
        e.preventDefault();
        return;
      }

      // Ignore small scroll deltas (e.g. minor trackpad/finger touches)
      if (Math.abs(e.deltaY) < WHEEL_THRESHOLD) {
        return;
      }

      // Section tops, in page order. The footer target is the very bottom.
      const maxScroll = container.scrollHeight - container.clientHeight;
      const tops = sections.map((id) => {
        if (id === "footer") return maxScroll;
        const el = document.getElementById(id);
        return el ? el.offsetTop : null;
      });

      const y = container.scrollTop;
      const viewH = container.clientHeight;

      // The section we are in: the last one whose top is at or above the view.
      let currentIdx = 0;
      for (let i = 0; i < sections.length; i++) {
        const t = tops[i];
        if (t !== null && t <= y + 2) currentIdx = i;
      }
      const nextTopOf = (i: number) => {
        for (let j = i + 1; j < sections.length; j++) {
          if (tops[j] !== null) return tops[j] as number;
        }
        return container.scrollHeight;
      };
      const currentTop = tops[currentIdx] ?? 0;
      const currentBottom = nextTopOf(currentIdx);
      const direction = e.deltaY > 0 ? 1 : -1;

      // A section taller than the screen (common on laptops): scroll through
      // it normally instead of jumping past the content below the fold.
      const isTall = currentBottom - currentTop > viewH + 4;
      if (isTall) {
        if (direction > 0 && y + viewH < currentBottom - 4) return;
        if (direction < 0 && y > currentTop + 4) return;
      }

      e.preventDefault();
      activeIndex.current = currentIdx;

      // Part-way into a short section (after scrolling through a tall one):
      // going up first aligns to this section's top.
      if (!isTall && direction < 0 && y > currentTop + 4) {
        isScrolling.current = true;
        snapScrollTo(container, currentTop, 900);
        return;
      }

      const nextIndex = activeIndex.current + direction;

      if (nextIndex >= 0 && nextIndex < sections.length) {
        isScrolling.current = true;
        activeIndex.current = nextIndex;

        let targetOffset = tops[nextIndex];
        if (targetOffset === null) {
          isScrolling.current = false;
          return;
        }
        // Going up into a tall section: land on its last screen, not its top.
        if (direction < 0) {
          const prevBottom = nextTopOf(nextIndex);
          if (prevBottom - targetOffset > viewH + 4) {
            targetOffset = Math.max(targetOffset, prevBottom - viewH);
          }
        }
        targetOffset = Math.min(targetOffset, maxScroll);

        // 1400ms duration for a beautifully smooth, premium, "little slow" snap
        snapScrollTo(container, targetOffset, 1400);
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });

    // Expose the custom scroll function to global window
    (window as any).__customScrollTo = (targetId: string) => {
      let index = sections.indexOf(targetId);
      let targetOffset = 0;

      if (targetId === "footer" && index !== -1) {
        targetOffset = container.scrollHeight - container.clientHeight;
      } else {
        const targetElement = document.getElementById(targetId);
        if (targetElement && index !== -1) {
          targetOffset = targetElement.offsetTop;
        } else {
          return;
        }
      }

      isScrolling.current = true;
      activeIndex.current = index;
      snapScrollTo(container, targetOffset, 1400);
    };

    return () => {
      container.removeEventListener("wheel", handleWheel);
      delete (window as any).__customScrollTo;
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [pathname]);

  return null;
}
