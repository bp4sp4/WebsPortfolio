"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import { QUALITY } from "@/lib/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { reduceMotion } from "@/components/home/useHomeMotion";
import s from "@/styles/main.module.css";

const P = "/detail__main/page3imgs/";
type Part = string | { img: string; pos?: string };

const LINES: Part[][] = [
  ["QA 테스터로 시작해", "화면을 만드는 사람이 됐습니다."],
  ["5개 사업부가 매일 쓰는 ERP", { img: "office_v2_chip.webp" }, "를 처음부터 만들었고,"],
  ["취업 앱", { img: "baroapp_home.webp", pos: "50% 23.5%" }, "은 2주 만에 앱스토어에 올렸습니다."],
];

/** 소개 — 큰 문장 하나. 스크롤하는 만큼 글자가 또렷해지고, 말하는 서비스의 화면이 문장 사이에서 벌어진다 */
export default function MainIntro() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduceMotion()) return;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: rootRef.current, start: "top 78%", end: "bottom 82%", scrub: 0.4 },
      });
      gsap.utils.toArray<HTMLElement>("[data-w], [data-pic]").forEach((el, i) => {
        if (el.hasAttribute("data-pic")) tl.from(el, { width: 0, duration: 3 }, i);
        else tl.from(el, { opacity: 0.16, duration: 1.5 }, i);
      });
    },
    { scope: rootRef }
  );

  return (
    <section id="about" ref={rootRef} className={s.intro}>
      {LINES.map((parts, i) => (
        <p key={i}>
          {parts.map((part, j) =>
            typeof part === "string" ? (
              <Fragment key={j}>
                {j > 0 && typeof parts[j - 1] === "string" && " "}
                {part.split(" ").map((w, k) => (
                  <Fragment key={k}>
                    {k > 0 && " "}
                    <span data-w>{w}</span>
                  </Fragment>
                ))}
              </Fragment>
            ) : (
              <span key={j} data-pic className={s.intro_pic}>
                <Image quality={QUALITY} src={P + part.img} alt="" fill sizes="260px" style={{ objectPosition: part.pos ?? "50% 0" }} />
              </span>
            )
          )}
        </p>
      ))}
    </section>
  );
}
