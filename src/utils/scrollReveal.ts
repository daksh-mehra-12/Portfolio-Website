import { useEffect } from "react";
import { shouldRevealSection } from "../data/portfolioData";

export function useScrollRevealSections(): void {
  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".scroll-reveal-section")
    );

    const updateTotalCountAttr = () => {
      const revealedCount = document.querySelectorAll(
        '.scroll-reveal-section[data-scroll-revealed="true"]'
      ).length;
      document.documentElement.setAttribute(
        "data-revealed-sections-count",
        String(revealedCount)
      );
    };

    let observer: IntersectionObserver | null = null;

    const markRevealed = (el: HTMLElement) => {
      if (el.getAttribute("data-scroll-revealed") !== "true") {
        el.classList.add("section-revealed");
        el.setAttribute("data-scroll-revealed", "true");
        observer?.unobserve(el);
      }
    };

    const evaluateSectionsOnViewport = () => {
      const vh =
        window.innerHeight || document.documentElement.clientHeight || 800;
      sections.forEach((section) => {
        if (section.getAttribute("data-scroll-revealed") === "true") {
          section.classList.add("section-revealed");
          return;
        }
        const rect = section.getBoundingClientRect();
        const isIntersecting = rect.top <= vh * 0.94 && rect.bottom >= 0;
        if (
          shouldRevealSection(
            isIntersecting,
            rect.top,
            vh,
            prefersReducedMotion
          )
        ) {
          markRevealed(section);
        } else if (!section.hasAttribute("data-scroll-revealed")) {
          section.setAttribute("data-scroll-revealed", "false");
        }
      });
      updateTotalCountAttr();
    };

    evaluateSectionsOnViewport();

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const vh =
            window.innerHeight || document.documentElement.clientHeight || 800;
          let changed = false;
          entries.forEach((entry) => {
            const target = entry.target as HTMLElement;
            if (target.getAttribute("data-scroll-revealed") === "true") {
              return;
            }
            if (
              shouldRevealSection(
                entry.isIntersecting,
                entry.boundingClientRect.top,
                vh,
                prefersReducedMotion
              )
            ) {
              markRevealed(target);
              changed = true;
            }
          });
          if (changed) {
            updateTotalCountAttr();
          }
        },
        {
          root: null,
          rootMargin: "0px 0px -4% 0px",
          threshold: [0, 0.04, 0.1],
        }
      );

      sections.forEach((section) => {
        if (section.getAttribute("data-scroll-revealed") !== "true") {
          observer?.observe(section);
        }
      });
    }

    let rafId = 0;
    const handleScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        evaluateSectionsOnViewport();
      });
    };

    window.addEventListener("scroll", handleScrollOrResize, {
      passive: true,
      capture: true,
    });
    document.addEventListener("scroll", handleScrollOrResize, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      if (observer) {
        observer.disconnect();
      }
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", handleScrollOrResize, {
        capture: true,
      });
      document.removeEventListener("scroll", handleScrollOrResize, {
        capture: true,
      });
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, []);
}
