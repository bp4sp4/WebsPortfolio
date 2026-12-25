"use client";

import { useRef, useState, type CSSProperties } from "react";
import f from "@/styles/features.module.css";
import { Hand, useAutoplay } from "./shared";

const OPEN = 60;
const FROM = 34;

/** 진도 막대를 끌어 60%를 넘기면 시험이 열린다 */
export default function LessonDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(FROM);
  const [exam, setExam] = useState(false);
  const rest = useRef(0);

  const stop = useAutoplay(
    root,
    () => {
      if (now < 78) return setNow(now + 1);
      if (++rest.current < 28) return;
      rest.current = 0;
      setNow(FROM);
    },
    75
  );

  const ready = now >= OPEN;

  return (
    <div ref={root} className={`${f.lesson} ${ready ? f.ready : ""}`} style={{ "--now": `${now}%` } as CSSProperties}>
      <p>강의 진도율</p>
      <strong>
        {now}
        <small>%</small>
      </strong>
      <div className={f.track}>
        <input
          type="range"
          min={0}
          max={100}
          value={now}
          aria-label="강의 진도율"
          data-aim
          onPointerDown={stop}
          onChange={(e) => {
            stop();
            setExam(false);
            setNow(Number(e.target.value));
          }}
        />
        <i aria-hidden="true">시험 {OPEN}%</i>
      </div>
      <button
        type="button"
        disabled={!ready}
        onClick={() => {
          stop();
          setExam(true);
        }}
      >
        {!ready ? `${OPEN}%부터 시험이 열립니다` : exam ? "20문항, 60분 시작합니다" : "시험 보기"}
      </button>
      <Hand root={root} say="끌어 보세요" spot={now} />
    </div>
  );
}
