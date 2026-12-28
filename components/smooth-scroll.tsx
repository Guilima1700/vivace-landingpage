"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const wheel = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let scroll: Lenis | undefined;

    function configure() {
      scroll?.destroy();
      scroll = wheel.matches ? new Lenis({
        autoRaf: true,
        lerp: .115,
        stopInertiaOnNavigate: true,
        prevent: (node) => node.matches("dialog, textarea, select"),
      }) : undefined;
    }

    // O clique em uma âncora ou a abertura de um diálogo interrompe a inércia.
    function interrupt() {
      if (scroll?.isScrolling === "smooth") scroll.reset();
    }

    configure();
    wheel.addEventListener("change", configure);
    window.addEventListener("pointerdown", interrupt, true);
    window.addEventListener("keydown", interrupt, true);
    return () => {
      scroll?.destroy();
      wheel.removeEventListener("change", configure);
      window.removeEventListener("pointerdown", interrupt, true);
      window.removeEventListener("keydown", interrupt, true);
    };
  }, []);

  return null;
}
