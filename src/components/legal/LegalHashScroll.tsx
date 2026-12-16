"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function scrollToHash(smooth: boolean) {
  const id = window.location.hash.replace(/^#/, "");
  if (!id) return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  }
}

export default function LegalHashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/terms") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smooth = !reduce;
    const run = () => scrollToHash(smooth);
    run();
    const t = window.setTimeout(run, 120);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    const onHashChange = () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollToHash(!reduce);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return null;
}