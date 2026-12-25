"use client";

import { useRef } from "react";
import { stack } from "@/data/profile";
import s from "@/styles/home.module.css";
import { useRevealUp } from "./useHomeMotion";

/**
 * 기술 스택 — 분야별 카드 (어디에 썼는지까지 함께).
 * 채용 담당자가 한눈에 훑을 수 있도록 고정 · 흩어짐 연출 없이 카드가 차례로 떠오르기만 한다.
 */
export default function HomeSkills() {
  const rootRef = useRef<HTMLElement>(null);
  useRevealUp(rootRef);

  return (
    <section id="skills" ref={rootRef} className={s.skills}>
      <div data-up className={s.head}>
        <div className={s.eyebrow}>Skills</div>
        <h2 className={s.title}>
          흩어진 기술을 모아
          <br />
          하나의 서비스로 만듭니다
        </h2>
      </div>

      <div className={s.sk_grid}>
        {stack.map((g, i) => (
          <div key={g.group} data-up={(i % 3) * 0.08} className={`${s.sk_card} ${i === 0 ? s.sk_card_main : ""}`}>
            <h3 className={s.sk_group}>{g.group}</h3>
            <ul className={s.sk_items}>
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={s.sk_where}>{g.where}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
