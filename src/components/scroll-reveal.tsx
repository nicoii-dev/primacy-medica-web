"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    const showAll = () => {
      elements.forEach((element) => element.classList.add("is-visible"));
    };

    if (elements.length === 0) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showAll();
      return;
    }

    let observer: IntersectionObserver | null = null;
    const fallbackTimer = window.setTimeout(showAll, 1500);

    const reveal = (element: HTMLElement) => {
      element.classList.add("is-visible");
      observer?.unobserve(element);
    };

    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120 && rect.bottom > -120) {
        element.classList.add("is-visible");
      }
    });

    document.documentElement.classList.add("reveal-ready");

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "120px 0px 120px 0px",
      }
    );

    elements.forEach((element) => {
      if (!element.classList.contains("is-visible")) {
        observer?.observe(element);
      }
    });

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        observer?.disconnect();
        showAll();
      }
    };

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      window.clearTimeout(fallbackTimer);
      mediaQuery.removeEventListener("change", handleChange);
      observer?.disconnect();
    };
  }, []);

  return null;
}
