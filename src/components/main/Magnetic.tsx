"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { reduceMotion } from "@/components/home/useHomeMotion";

/** 마우스가 가까이 오면 살짝 끌려오는 버튼 (마우스가 있는 기기에서만) */
export default function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el || reduceMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    let box: DOMRect | null = null;
    const enter = () => {
      box = el.getBoundingClientRect();
    };
    const move = (e: MouseEvent) => {
      if (!box) return;
      x((e.clientX - box.left - box.width / 2) * 0.3);
      y((e.clientY - box.top - box.height / 2) * 0.3);
    };
    const leave = () => {
      box = null;
      x(0);
      y(0);
    };
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  });

  return (
    <span ref={ref} className={className} style={{ display: "inline-block" }}>
      {children}
    </span>
  );
}
