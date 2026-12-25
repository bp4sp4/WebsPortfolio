"use client";

import { useRef, useState } from "react";
import f from "@/styles/features.module.css";
import { Hand, Num, useAutoplay } from "./shared";

/** 앱의 교육포인트 화면과 같은 항목과 금액 */
const TASKS = [
  { name: "휴대폰 인증하기", point: 10000 },
  { name: "직업진단 받기", point: 5000 },
  { name: "희망 조건 적기", point: 3000 },
];

export default function PointDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [got, setGot] = useState<number[]>([]);
  const wait = useRef(0);

  const stop = useAutoplay(
    root,
    () => {
      if (got.length < TASKS.length) {
        wait.current = 0;
        setGot([...got, TASKS.findIndex((_, i) => !got.includes(i))]);
      } else if (++wait.current > 1) setGot([]);
    },
    1500
  );

  const total = got.reduce((sum, i) => sum + TASKS[i].point, 0);
  const done = got.length === TASKS.length;
  const next = TASKS.findIndex((_, i) => !got.includes(i));

  return (
    <div ref={root} className={f.point}>
      <p>내 교육포인트</p>
      <p className={f.point_sum}>
        <i key={got.length} aria-hidden="true">
          P
        </i>
        <Num value={total} />P
      </p>
      <ul>
        {TASKS.map((t, i) => (
          <li key={t.name}>
            <span>
              {t.name}
              <small>+{t.point.toLocaleString("ko-KR")}P</small>
            </span>
            <button
              type="button"
              aria-label={`${t.name} 포인트 받기`}
              disabled={got.includes(i)}
              data-aim={i === next ? 0.6 : undefined}
              onClick={() => {
                stop();
                setGot((g) => [...g, i]);
              }}
            >
              {got.includes(i) ? "받음" : "받기"}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={f.again}
        disabled={!done}
        data-aim={done ? 0.6 : undefined}
        onClick={() => {
          stop();
          setGot([]);
        }}
      >
        처음부터 다시
      </button>
      <Hand root={root} say="눌러서 받아 보세요" step={got.length} />
    </div>
  );
}
