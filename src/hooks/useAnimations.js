import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(prefersReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delay = options.delay ?? 0;
  const style = visible
    ? { opacity: 1, transform: "translate3d(0, 0, 0)", transitionDelay: `${delay}ms` }
    : { opacity: 0, transform: "translate3d(0, 18px, 0)" };

  return {
    ref,
    className: `transition-all duration-700 ease-out ${options.className ?? ""}`.trim(),
    style,
  };
}

export function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0]?.replace("#", "") ?? "");

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const sections = sectionIds
      .map((id) => document.querySelector(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { threshold: [0.25, 0.4, 0.6], rootMargin: "-15% 0px -65% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [sectionIds]);

  return active;
}

export function useMobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return { open, setOpen, toggle: () => setOpen((v) => !v), close: () => setOpen(false) };
}

export function scrollToSection(href, navHeight = 0) {
  const target = document.querySelector(href);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 14;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}
