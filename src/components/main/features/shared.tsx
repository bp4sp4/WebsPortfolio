"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { reduceMotion } from "@/components/home/useHomeMotion";
import { gsap } from "@/lib/gsap";
import f from "@/styles/features.module.css";

/**
 * 화면에 보이는 동안 tick 을 되풀이해 저절로 움직이게 한다.
 * 마우스가 눌리는 곳(버튼·막대·서명 칸)에 올라간 동안에만 누르기 쉽게 잠시 멈추고, 방문자가 만지면 돌려받은 stop 을 불러 완전히 멈춘다.
 * 움직이는 중이면 data-auto, 만진 뒤면 data-used 를 붙여 손 모양(Hand)이 함께 나타나고 사라진다.
 */
export function useAutoplay(ref: RefObject<HTMLElement | null>, tick: () => void, ms: number) {
  const latest = useRef(tick);
  const touched = useRef(false);
  const sync = useRef(() => {});

  useEffect(() => {
    latest.current = tick;
  });

  useEffect(() => {
    const el = ref.current;
    if (reduceMotion() || !el) return;
    let id = 0;
    let seen = false;
    let over = false;
    let back = 0;
    sync.current = () => {
      window.clearInterval(id);
      const on = seen && !over && !touched.current;
      el.toggleAttribute("data-auto", on);
      if (on) id = window.setInterval(() => latest.current(), ms);
    };
    const hover = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const on = e.type === "pointerover" && !!(e.target as Element).closest("button:not(:disabled), input, textarea, svg");
      window.clearTimeout(back);
      if (on === over) return;
      // 버튼 사이를 지날 때 깜빡이지 않도록 다시 움직이는 쪽만 조금 늦춘다
      back = window.setTimeout(
        () => {
          over = on;
          sync.current();
        },
        on ? 0 : 400
      );
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        sync.current();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    el.addEventListener("pointerover", hover);
    el.addEventListener("pointerleave", hover);
    return () => {
      io.disconnect();
      window.clearInterval(id);
      window.clearTimeout(back);
      el.removeEventListener("pointerover", hover);
      el.removeEventListener("pointerleave", hover);
    };
  }, [ref, ms]);

  return () => {
    touched.current = true;
    ref.current?.setAttribute("data-used", "");
    sync.current();
  };
}

/**
 * 누를 곳을 짚어 주는 커서와 안내 말풍선. 방문자가 만지기 전까지만 보인다.
 * 다음에 누를 요소에 data-aim(가로 위치 0~1)을 붙이면 그 자리로 가고, step 이 바뀌는 순간 누르는 시늉을 한다(null 이면 안 누른다).
 * 막대(input)는 손잡이를, 선(path)은 그려지는 끝을 따라간다.
 */
export function Hand({ root, say, step, spot, wait = 450 }: { root: RefObject<HTMLElement | null>; say: string; step?: unknown; spot?: unknown; wait?: number }) {
  const hand = useRef<HTMLSpanElement>(null);
  const last = useRef(step);

  useEffect(() => {
    const box = root.current;
    const el = hand.current;
    if (!box || !el) return;
    let frame = 0;

    const put = (x: number, y: number) => {
      const r = box.getBoundingClientRect();
      const left = x - r.left;
      const top = y - r.top;
      el.style.transform = `translate(${left}px, ${top}px)`;
      // 말풍선은 칸 안에 머물게 옆으로 밀고, 다음에 누를 줄을 가리지 않게 되도록 위에 띄운다
      const tag = el.lastElementChild as HTMLElement;
      tag.style.left = `${Math.max(10 - left, Math.min(18, r.width - 10 - tag.offsetWidth - left))}px`;
      el.toggleAttribute("data-up", top > r.height * 0.3);
      el.setAttribute("data-ready", "");
    };
    const place = () => {
      window.cancelAnimationFrame(frame);
      const to = box.querySelector("[data-aim]");
      if (!to) return el.removeAttribute("data-ready");
      const follow = to instanceof SVGPathElement || to instanceof HTMLInputElement;
      el.toggleAttribute("data-follow", follow);
      if (to instanceof SVGPathElement) {
        const long = to.getTotalLength();
        const trace = () => {
          const left = parseFloat(getComputedStyle(to).strokeDashoffset) || 0;
          const m = to.getScreenCTM();
          if (m) {
            const p = to.getPointAtLength(long * (1 - left)).matrixTransform(m);
            put(p.x, p.y);
          }
          if (left > 0) frame = window.requestAnimationFrame(trace);
        };
        return trace();
      }
      const t = to.getBoundingClientRect();
      const at = to instanceof HTMLInputElement ? Number(to.value) / 100 : Number(to.getAttribute("data-aim"));
      put(t.left + t.width * at, t.top + t.height * 0.55);
    };

    let id = 0;
    const slow = !box.querySelector("path[data-aim], input[data-aim]");
    if (last.current !== step) {
      last.current = step;
      if (step != null && box.hasAttribute("data-auto")) {
        el.setAttribute("data-press", "");
        id = window.setTimeout(() => {
          el.removeAttribute("data-press");
          place();
        }, wait);
      } else place();
    } else if (slow && el.hasAttribute("data-ready")) id = window.setTimeout(place, wait);
    else place();

    // 글꼴이 늦게 오거나 창 크기가 바뀌면, 또 다시 보이기 시작하면 자리를 새로 잰다
    const size = new ResizeObserver(() => !el.hasAttribute("data-press") && place());
    size.observe(box);
    const shown = new MutationObserver(() => box.hasAttribute("data-auto") && place());
    shown.observe(box, { attributes: true, attributeFilter: ["data-auto"] });
    return () => {
      window.clearTimeout(id);
      window.cancelAnimationFrame(frame);
      el.removeAttribute("data-press");
      size.disconnect();
      shown.disconnect();
    };
  }, [root, step, spot, wait]);

  return (
    <span ref={hand} className={f.hand} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M4 2.5 20.2 11.4 12.6 13.3 9 20.6Z" />
      </svg>
      <em>{say}</em>
    </span>
  );
}

/** 값이 바뀌면 숫자가 굴러가며 따라간다. delay 는 여러 숫자를 차례로 출발시킬 때 쓴다(초) */
export function Num({ value, delay = 0 }: { value: number; delay?: number }) {
  const el = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const [first] = useState(value);

  useEffect(() => {
    const draw = (v: number) => {
      shown.current = v;
      if (el.current) el.current.textContent = Math.round(v).toLocaleString("ko-KR");
    };
    if (reduceMotion()) return draw(value);
    const box = { v: shown.current };
    const tween = gsap.to(box, { v: value, duration: delay ? 1 : 0.7, delay, ease: "power2.out", onUpdate: () => draw(box.v) });
    return () => {
      tween.kill();
    };
    // delay 만 바뀔 때는 이미 도착한 숫자를 다시 굴리지 않는다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span ref={el}>{first.toLocaleString("ko-KR")}</span>;
}
