"use client";

import { useRef, useState, type PointerEvent } from "react";
import f from "@/styles/features.module.css";
import { Hand, useAutoplay } from "./shared";

const W = 480;
const H = 170;
/** 만지기 전에 저절로 그려지는 예시 서명 */
const SAMPLE = "M92 98 C 96 48, 142 34, 134 68 S 92 128, 140 112 S 176 70, 182 96 S 196 124, 214 90 S 232 74, 238 100 S 262 116, 276 82 S 292 38, 294 88 S 312 128, 340 92 S 372 74, 408 86";

/** 상자 안에 직접 서명하고 제출하는 전자계약 */
export default function SignDemo() {
  const root = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);
  /** null 이면 아직 만지지 않아 예시 서명을 보여준다 */
  const [lines, setLines] = useState<string[] | null>(null);
  const [sent, setSent] = useState(false);
  // 0~2 서명하는 동안, 3~4 제출된 모습
  const [n, setN] = useState(0);
  const stop = useAutoplay(
    root,
    () => {
      const next = (n + 1) % 5;
      setN(next);
      setSent(next > 2);
    },
    1100
  );

  const at = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return `${(((e.clientX - r.left) / r.width) * W).toFixed(1)} ${(((e.clientY - r.top) / r.height) * H).toFixed(1)}`;
  };
  const down = (e: PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const p = at(e);
    // 제출한 뒤 다시 그리면 새 서명으로 시작한다
    setLines([...(sent ? [] : (lines ?? [])), `M${p} L${p}`]);
    setSent(false);
  };
  const move = (e: PointerEvent<SVGSVGElement>) => {
    if (!drawing.current) return;
    const p = at(e);
    setLines((l) => l && [...l.slice(0, -1), `${l[l.length - 1]} L${p}`]);
  };
  const up = () => {
    drawing.current = false;
  };

  const empty = lines?.length === 0;
  const inking = n < 3;

  return (
    <div ref={root} className={f.sign}>
      <div className={f.paper}>
        <b>교·강사 계약서</b>
        <p>위 내용을 확인했으며, 이에 동의하고 서명합니다.</p>
        <div className={f.pad}>
          <svg viewBox={`0 0 ${W} ${H}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="img" aria-label="서명 칸">
            {lines ? lines.map((d, i) => <path key={i} d={d} />) : <path key={String(inking)} d={SAMPLE} pathLength={1} className={inking ? f.ink : ""} data-aim={n < 2 ? 1 : undefined} />}
          </svg>
          {empty && <span>여기에 서명해 보세요</span>}
          <strong className={sent ? f.stamp : ""} aria-hidden={!sent}>
            서명 완료
          </strong>
        </div>
      </div>
      <div className={f.sign_foot}>
        <button
          type="button"
          onClick={() => {
            stop();
            setSent(false);
            setLines([]);
          }}
        >
          직접 서명하기
        </button>
        <button
          type="button"
          disabled={empty || sent}
          data-aim={n > 1 ? 0.6 : undefined}
          onClick={() => {
            stop();
            setSent(true);
          }}
        >
          제출하기
        </button>
      </div>
      <Hand root={root} say="서명해 보세요" step={sent ? 1 : null} spot={n < 2} wait={350} />
    </div>
  );
}
