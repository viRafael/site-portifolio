"use client";

import { useEffect } from "react";

const SECTIONS = ["sobre", "experiencia", "projetos"];

export function Effects() {
  useEffect(() => {
    const items = new Map(
      SECTIONS.map((id) => [id, document.querySelector(`.nav-item[href="#${id}"]`)]),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          items.forEach((el, id) => el?.classList.toggle("active", id === e.target.id));
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const glow = document.getElementById("cursor-glow");
    const move = (e: MouseEvent) => {
      glow?.style.setProperty("--cx", e.clientX + "px");
      glow?.style.setProperty("--cy", e.clientY + "px");
    };
    const leave = () => glow?.style.setProperty("--cx", "-999px");
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);

    return () => {
      observer.disconnect();
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  return null;
}
