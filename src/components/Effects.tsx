"use client";

import { useEffect } from "react";

const SECTIONS = ["sobre", "experiencia", "projetos"];

export function Effects() {
  useEffect(() => {
    const items = new Map(
      SECTIONS.map((id) => [id, document.querySelector(`.nav-item[href="#${id}"]`)]),
    );
    const setActive = (id: string) =>
      items.forEach((el, key) => {
        el?.classList.toggle("active", key === id);
        if (key === id) el?.setAttribute("aria-current", "true");
        else el?.removeAttribute("aria-current");
      });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) setActive(SECTIONS[SECTIONS.length - 1]);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const glow = document.getElementById("cursor-glow");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let x = 0;
    let y = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (glow) glow.style.transform = `translate3d(${x - 500}px, ${y - 500}px, 0)`;
      });
    };
    const show = () => glow && (glow.style.opacity = "1");
    const hide = () => glow && (glow.style.opacity = "0");
    const root = document.documentElement;
    const glowEnabled = glow && fine.matches && !reduce.matches;
    if (glowEnabled) {
      window.addEventListener("pointermove", move, { passive: true });
      root.addEventListener("mouseenter", show);
      root.addEventListener("mouseleave", hide);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (glowEnabled) {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", move);
        root.removeEventListener("mouseenter", show);
        root.removeEventListener("mouseleave", hide);
      }
    };
  }, []);

  return null;
}
