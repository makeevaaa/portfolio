"use client";

import { useEffect } from "react";

export function ScrollToHash() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const target = params.get("scrollTo");
    if (target) {
      const tick = () => {
        const el = document.getElementById(target);
        if (el) {
          el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
        }
      };


      requestAnimationFrame(tick);
      setTimeout(tick, 400);
    }
  }, []);
  return null;
}
