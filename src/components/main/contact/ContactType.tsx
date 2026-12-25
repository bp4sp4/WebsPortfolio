"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { reduceMotion } from "@/components/home/useHomeMotion";
import s from "@/styles/contact.module.css";
import { ContactFoot, EMAIL, useCopyEmail } from "./shared";

const LINES = [EMAIL.split("@")[0], `@${EMAIL.split("@")[1]}`];

/** 초대형 주소 — 메일 주소가 화면을 채우고, 커서 가까이 있는 글자가 위로 늘어난다. 누르면 복사된다 */
export default function ContactType({ id }: { id?: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const { copied, setCopied, copy } = useCopyEmail();

  useGSAP(
    () => {
      const chars = gsap.utils.toArray<HTMLElement>("[data-c]");
      if (reduceMotion()) return;
      gsap.from(chars, {
        yPercent: 120,
        duration: 0.9,
        stagger: 0.03,
        ease: "power4.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 55%", once: true },
      });
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const root = rootRef.current!;
      const to = chars.map((c) => gsap.quickTo(c.firstElementChild, "scaleY", { duration: 0.45, ease: "power3.out" }));
      const move = (e: MouseEvent) => {
        const reach = window.innerWidth * 0.2;
        chars.forEach((c, i) => {
          const r = c.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), (e.clientY - (r.top + r.height / 2)) * 0.8);
          to[i](1 + 0.55 * Math.max(0, 1 - d / reach) ** 1.4);
        });
      };
      const leave = () => to.forEach((f) => f(1));
      root.addEventListener("mousemove", move);
      root.addEventListener("mouseleave", leave);
      return () => {
        root.removeEventListener("mousemove", move);
        root.removeEventListener("mouseleave", leave);
      };
    },
    { scope: rootRef }
  );

  return (
    <section id={id} ref={rootRef} className={s.type} aria-label="연락">
      <p className={s.type_top}>
        막히는 곳을 함께 찾을 개발자가 필요하신가요?
        <span role="status">{copied ? "복사했습니다. 붙여넣기만 하세요" : "주소를 누르면 복사됩니다"}</span>
      </p>
      <button
        type="button"
        className={s.type_mail}
        aria-label={`메일 주소 ${EMAIL} 복사`}
        onClick={async () => {
          if (await copy()) setTimeout(() => setCopied(false), 2600);
          else window.location.href = `mailto:${EMAIL}`; // 복사를 막는 앱 안 브라우저용
        }}
      >
        {LINES.map((l) => (
          <span key={l} aria-hidden="true">
            {[...l].map((c, i) => (
              <span key={i} data-c>
                <i>{c}</i>
              </span>
            ))}
          </span>
        ))}
      </button>
      <ContactFoot email={false} />
    </section>
  );
}
