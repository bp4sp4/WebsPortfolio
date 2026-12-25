"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Archivo } from "next/font/google";
import { useLenis } from "lenis/react";
import { contactInfo } from "@/data/profile";
import { useGoTo } from "@/components/home/useHomeMotion";
import s from "@/styles/main.module.css";
import Magnetic from "./Magnetic";

/** 이름표에만 쓰는 넓은 글꼴 */
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

const LINKS = [
  { href: "#projects", label: "프로젝트" },
  { href: "#features", label: "기능" },
  { href: "#career", label: "경력" },
  { href: "#contact", label: "연락" },
];

/** 첫 화면에는 글자 메뉴, 아래로 내려가면(모바일은 항상) 오른쪽 위 동그란 메뉴 버튼 */
export default function MainNav() {
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const goTo = useGoTo();

  useEffect(() => {
    const onScroll = () => setAway(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    panelRef.current?.querySelector("a")?.focus({ preventScroll: true });
    const btn = btnRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      // 메뉴가 열려 있는 동안 포커스는 닫기 버튼과 메뉴 안에서만 돈다
      const items = [btn, ...(panelRef.current?.querySelectorAll<HTMLElement>("a") ?? [])].filter(Boolean) as HTMLElement[];
      const at = items.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      items[(at + (e.shiftKey ? -1 : 1) + items.length) % items.length]?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      btn?.focus({ preventScroll: true });
    };
  }, [open, lenis]);

  const go = (e: MouseEvent<HTMLElement>, href: string) => {
    setOpen(false);
    lenis?.start();
    goTo(e, href);
  };

  return (
    <>
      <nav className={s.nav} aria-label="주요 메뉴">
        <a href="#top" onClick={(e) => go(e, "#top")} className={`${s.nav_name} ${wide.className}`} aria-label="Sanghun Webs Portfolio, 맨 위로">
          <b>Sanghun</b>
          <span>Webs Portfolio</span>
        </a>
        <div className={s.nav_links}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
              {l.label}
            </a>
          ))}
        </div>
      </nav>

      <div className={`${s.burger} ${away || open ? s.burger_on : ""}`}>
        <Magnetic>
          <button
            ref={btnRef}
            type="button"
            aria-expanded={open}
            aria-controls="main-menu"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            className={open ? s.burger_open : ""}
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
          </button>
        </Magnetic>
      </div>

      <div className={`${s.veil} ${open ? s.veil_on : ""}`} onClick={() => setOpen(false)} />
      <div id="main-menu" ref={panelRef} className={`${s.menu} ${open ? s.menu_on : ""}`} inert={!open}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className={s.menu_link}>
            {l.label}
          </a>
        ))}
        <div className={s.menu_foot}>
          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          <a href="https://github.com/bp4sp4" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </>
  );
}
