"use client";

import { useEffect, useRef, useState } from "react";
import f from "@/styles/features.module.css";
import { Hand, Num, useAutoplay } from "./shared";

const ASK = "제가 야근이 많은데 수업을 다 들을 수 있을까요?";
const PICKS = [
  {
    say: "걱정되실 만해요. 보통 몇 시쯤 퇴근하세요?",
    reply: "늦으면 열 시요. 주말에 몰아서 들어도 되나요?",
    score: 86,
    tags: ["공감", "상황 질문"],
    why: "퇴근 시간을 먼저 물어 방법을 맞췄습니다.",
  },
  {
    say: "다들 잘 들으세요. 바로 등록해 드릴까요?",
    reply: "음, 조금 더 생각해 볼게요.",
    score: 41,
    tags: ["공감 없음", "성급한 권유"],
    why: "걱정을 듣기 전에 등록부터 권했습니다.",
  },
];

/** 저절로 넘어가는 순서: 0 고르는 중 · 1 내 답 · 2 고객 반응 · 3 채점 */
const FLOW = [0, 0, 1, 2, 3, 3, 3];
const MINE = FLOW.indexOf(1);

/** 답을 고르면 AI 고객의 반응과 점수가 달라지는 상담 연습 */
export default function TalkDemo() {
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [{ pick, n }, set] = useState({ pick: 0, n: 0 });
  const stage = FLOW[n];
  const it = PICKS[pick];

  const stop = useAutoplay(root, () => set((s) => (s.n + 1 < FLOW.length ? { ...s, n: s.n + 1 } : { pick: 1 - s.pick, n: 0 })), 1500);

  const clear = () => timers.current.splice(0).forEach((id) => window.clearTimeout(id));
  useEffect(() => clear, []);

  const choose = (p: number) => {
    stop();
    clear();
    set({ pick: p, n: MINE });
    timers.current = [900, 1900].map((ms, i) => window.setTimeout(() => set({ pick: p, n: MINE + 1 + i }), ms));
  };

  return (
    <div ref={root} className={f.talk}>
      <div className={f.log}>
        <p>{ASK}</p>
        <p className={`${f.me} ${stage > 0 ? "" : f.unsaid}`}>{it.say}</p>
        <p className={stage > 1 ? "" : f.unsaid}>{it.reply}</p>
      </div>
      <div className={f.desk}>
        <div className={`${f.picks} ${stage === 0 ? f.show : ""}`} inert={stage !== 0}>
          <small>어떻게 답할까요?</small>
          {PICKS.map((p, i) => (
            <button key={p.say} type="button" onClick={() => choose(i)} className={n === 1 && i === pick ? f.aim : ""} data-aim={stage === 0 && i === pick ? 0.55 : undefined}>
              {p.say}
            </button>
          ))}
        </div>
        <div className={`${f.mark} ${stage === 3 ? f.show : ""} ${pick ? f.bad : ""}`} inert={stage !== 3}>
          <strong>
            <Num value={stage === 3 ? it.score : 0} />
            <small>점</small>
          </strong>
          <div>
            {it.tags.map((t) => (
              <em key={t}>{t}</em>
            ))}
            <p>{it.why}</p>
          </div>
          <button
            type="button"
            data-aim={stage === 3 ? 0.6 : undefined}
            onClick={() => {
              stop();
              clear();
              set({ pick: 0, n: 0 });
            }}
          >
            다시 연습
          </button>
        </div>
      </div>
      <Hand root={root} say="답을 골라 보세요" step={n < MINE} spot={stage} />
    </div>
  );
}
