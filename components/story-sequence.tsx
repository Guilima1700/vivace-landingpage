"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type ReactNode } from "react";

function smoothStep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function StorySequence({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current!;
    const stage = stageRef.current!;
    const slot = slotRef.current!;
    const frame = frameRef.current!;
    const photo = photoRef.current!;
    const copy = copyRef.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frameId = 0;
    let previousTime = 0;
    let progress = 0;
    let target = 0;
    let travel = 0;
    let header = 0;
    let draw: (value: number) => void;

    function animate(time: number) {
      frameId = 0;
      // Amortecimento independente da taxa de atualização, inclusive em telas de 120 Hz.
      const elapsed = previousTime ? time - previousTime : 16;
      previousTime = time;
      progress += (target - progress) * (1 - Math.exp(-elapsed / 85));
      if (Math.abs(target - progress) < .0005) {
        progress = target;
        previousTime = 0;
      } else {
        frameId = requestAnimationFrame(animate);
      }
      draw(progress);
    }

    function update() {
      if (!motion.matches || travel <= 0) return;
      const distance = header - section.getBoundingClientRect().top;
      const focused = copy.matches(":has(:focus-visible)");
      target = focused ? 1 : Math.min(1, Math.max(0, (distance / travel + .2) / 1.08));
      if (focused) progress = 1;
      if (!frameId && (focused || target !== progress)) frameId = requestAnimationFrame(animate);
    }

    function measure() {
      cancelAnimationFrame(frameId);
      frameId = previousTime = 0;
      window.removeEventListener("scroll", update);
      travel = section.offsetHeight - stage.offsetHeight;
      section.toggleAttribute("data-animate", motion.matches && travel > 0);
      if (!motion.matches || travel <= 0) {
        frame.style.clipPath = photo.style.transform = "";
        copy.style.opacity = copy.style.transform = copy.style.pointerEvents = "";
        return;
      }

      // O grid define o destino: à esquerda em telas largas, acima do texto nas estreitas.
      header = parseFloat(getComputedStyle(stage).top);
      const top = slot.offsetTop;
      const left = slot.offsetLeft;
      const right = stage.clientWidth - slot.offsetWidth - left;
      const bottom = stage.clientHeight - slot.offsetHeight - top;
      const stacked = copy.offsetTop >= top + slot.offsetHeight;
      const scale = Math.max(slot.offsetWidth / photo.offsetWidth, slot.offsetHeight / photo.offsetHeight);

      draw = (value) => {
        const t = smoothStep(value / .94);
        const text = stacked ? smoothStep((value - .17) / .63) : smoothStep((value - .54) / .4);
        const zoom = 1.06 + (scale - 1.06) * t;
        const photoX = (left - right) * t / 2;
        const photoY = (top - bottom) * t / 2;
        const copyX = stacked ? 0 : right * (1 - t) * .7;
        const copyY = stacked ? bottom * (1 - t) : 0;

        frame.style.clipPath = `inset(${top * t}px ${right * t}px ${bottom * t}px ${left * t}px)`;
        photo.style.transform = `translate3d(${photoX}px, ${photoY}px, 0) scale(${zoom})`;
        copy.style.transform = `translate3d(${copyX}px, ${copyY}px, 0)`;
        copy.style.opacity = String(text);
        copy.style.pointerEvents = text < .5 ? "none" : "";
      };
      update();
      progress = target;
      draw(progress);
      window.addEventListener("scroll", update, { passive: true });
    }

    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(stage);
    observer.observe(slot);
    motion.addEventListener("change", measure);
    copy.addEventListener("focusin", update);
    copy.addEventListener("focusout", update);
    measure();
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      motion.removeEventListener("change", measure);
      window.removeEventListener("scroll", update);
      copy.removeEventListener("focusin", update);
      copy.removeEventListener("focusout", update);
    };
  }, []);

  return <section ref={sectionRef} className="story-sequence" aria-labelledby="story-title">
    <div ref={stageRef} className="manifesto boutique-story">
      <figure ref={slotRef} className="manifesto-photo">
        <div ref={frameRef} className="story-frame photo-fill">
          <Image ref={photoRef} src="/images/editorial-pulseiras.webp" alt="Referência editorial de pulseiras douradas sobre seda clara" fill quality={82} sizes="100vw" />
        </div>
      </figure>
      <div ref={copyRef} className="manifesto-copy">{children}</div>
    </div>
  </section>;
}
