"use client";

import { useRef } from "react";
import { career, stack } from "@/data/profile";
import { useRevealUp } from "@/components/home/useHomeMotion";
import s from "@/styles/main.module.css";

export default function MainCareer() {
  const rootRef = useRef<HTMLElement>(null);
  useRevealUp(rootRef);

  return (
    <section id="career" ref={rootRef} className={s.career}>
      <div>
        <h2 data-up className={s.h2}>
          경력
        </h2>
        <ol className={s.jobs}>
          {[...career].reverse().map((c) => (
            <li key={c.org} data-up>
              <span>{c.period}</span>
              <b>{c.org}</b>
              <p>{c.role}</p>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h2 data-up className={s.h2}>
          쓰는 기술
        </h2>
        <dl className={s.stack}>
          {stack.map((g) => (
            <div key={g.group} data-up>
              <dt>{g.group}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
