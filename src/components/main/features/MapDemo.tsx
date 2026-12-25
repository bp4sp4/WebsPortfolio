"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { QUALITY } from "@/lib/image";
import f from "@/styles/features.module.css";
import { Hand, Num, useAutoplay } from "./shared";

/** 공개 지도(job24.co.kr/jobs/map)를 같은 위치에서 검색어만 바꿔 찍은 화면과 그때의 공고 수 (2026-12-25) */
const VIEWS = [
  { label: "전체", shot: "feat_map_all.webp", count: 3179 },
  { label: "요양보호사", shot: "feat_map_care.webp", count: 657 },
  { label: "경비", shot: "feat_map_guard.webp", count: 104 },
  { label: "조리", shot: "feat_map_cook.webp", count: 142 },
];

export default function MapDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const stop = useAutoplay(root, () => setAt((v) => (v + 1) % VIEWS.length), 2600);

  return (
    <div ref={root} className={f.map}>
      {VIEWS.map((v, i) => (
        <Image key={v.shot} src={`/detail__main/page3imgs/${v.shot}`} alt="" fill sizes="(max-width: 900px) 120vw, 62vw" quality={QUALITY} className={i === at ? f.map_on : ""} />
      ))}
      <div className={f.chips} role="group" aria-label="직종 고르기">
        {VIEWS.map((v, i) => (
          <button
            key={v.label}
            type="button"
            aria-pressed={i === at}
            data-aim={i === (at + 1) % VIEWS.length ? 0.6 : undefined}
            onClick={() => {
              stop();
              setAt(i);
            }}
          >
            {v.label}
          </button>
        ))}
      </div>
      <p className={f.map_count}>
        이 지도 안 공고{" "}
        <b>
          <Num value={VIEWS[at].count} />건
        </b>
      </p>
      <Hand root={root} say="직종을 눌러 보세요" step={at} />
    </div>
  );
}
