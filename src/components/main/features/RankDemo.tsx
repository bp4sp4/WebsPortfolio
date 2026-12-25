"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { reduceMotion } from "@/components/home/useHomeMotion";
import f from "@/styles/features.module.css";
import { Hand, Num, useAutoplay } from "./shared";

/** 이름과 금액은 모두 가상. parts 는 학점은행제·민간자격증·실습 매출 비중이고 막대 색이 된다 */
const PEOPLE = [
  { name: "조은별", team: 1, parts: [62, 25, 13] },
  { name: "배시우", team: 2, parts: [50, 35, 15] },
  { name: "박서아", team: 1, parts: [70, 18, 12] },
  { name: "최유나", team: 2, parts: [45, 30, 25] },
  { name: "정민재", team: 1, parts: [60, 28, 12] },
];
const START = [31250000, 28900000, 26400000, 22150000, 19800000];
/** 순위표에 나오지 않는 사람들의 매출 합계와 이번 달 목표 */
const OTHERS = 68700000;
const GOAL = 290000000;
const DEAL = 3400000;
/** 저절로 움직일 때 계약을 따는 순서. 순위가 자주 뒤집히도록 아래 사람이 먼저 오른다 */
const TURNS = [1, 3, 2, 4, 3, 0, 4, 2];
/** 등장할 때 한 줄이 늦게 들어오는 간격(초) */
const GAP = 0.17;

const sum = (list: number[]) => list.reduce((a, v) => a + v, OTHERS);

/** 한평생오피스 실시간 매출 현황판을 줄여 옮긴 것. 5위부터 차례로 들어오고, 계약을 딴 사람이 위 사람을 추월한다 */
export default function RankDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [sales, setSales] = useState(START);
  /** wait 는 화면 밖, enter 는 등장한 뒤. 움직임을 줄인 설정에서는 still 로 남는다 */
  const [phase, setPhase] = useState<"still" | "wait" | "enter">("still");
  const [deal, setDeal] = useState({ who: -1, id: 0 });

  useEffect(() => {
    if (reduceMotion() || !root.current) return;
    setPhase("wait");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) setPhase("enter");
        else if (!entry.isIntersecting) {
          // 다시 내려오면 등장부터 새로 보여준다
          setPhase("wait");
          setDeal((d) => ({ ...d, who: -1 }));
        }
      },
      { threshold: [0, 0.35] }
    );
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const add = (who: number) => {
    // 이번 달 목표를 채우면 처음 금액으로 돌아간다
    const more = sales.map((v, i) => (i === who ? v + DEAL : v));
    const full = sum(more) > GOAL;
    setSales(full ? START : more);
    setDeal({ who: full ? -1 : who, id: deal.id + 1 });
  };
  const next = TURNS[deal.id % TURNS.length];
  const stop = useAutoplay(root, () => add(next), 2300);

  const hidden = phase === "wait";
  const fresh = phase === "enter" && deal.who < 0;
  const total = sum(sales);
  const rate = (total / GOAL) * 100;
  const top = Math.max(...sales);
  const rank = (i: number) => sales.filter((v, j) => v > sales[i] || (v === sales[i] && j < i)).length;

  return (
    <div ref={root} className={`${f.rank} ${phase === "still" ? "" : f[phase]}`}>
      <div className={f.rank_head}>
        <p>
          <em>LIVE</em> 이번 달 실시간 매출
        </p>
        <strong>
          <Num value={hidden ? 0 : total} delay={fresh ? GAP : 0} />
          <small>원</small>
        </strong>
        <p className={f.goal}>
          달성률 <b>{rate.toFixed(1)}%</b>
          <span>
            <i style={{ width: hidden ? 0 : `${rate}%` }} />
          </span>
        </p>
      </div>
      <div className={f.rank_card}>
        <p>
          <b>영업 매출 순위</b> 누르면 계약 추가
        </p>
        <ul>
          {PEOPLE.map(({ name, team, parts }, i) => {
            const at = rank(i);
            const late = (PEOPLE.length - 1 - at) * GAP;
            const won = deal.who === i;
            return (
              <li key={name} data-aim={i === next ? 0.45 : undefined} style={{ "--at": at } as CSSProperties} className={`${at === 0 ? f.first : ""} ${won ? f[`lift_${deal.id % 2}`] : ""}`}>
                <button
                  type="button"
                  style={{ "--late": fresh ? `${late}s` : "0s" } as CSSProperties}
                  aria-label={`${name}, ${at + 1}위. 계약 추가`}
                  onClick={() => {
                    stop();
                    add(i);
                  }}
                >
                  {at < 3 ? <Image key={at} src={`/detail__main/page3imgs/medal_${at + 1}.webp`} alt="" width={56} height={56} /> : <i>{at + 1}</i>}
                  <b>{name}</b>
                  <small data-team={team}>{team}팀</small>
                  <span className={f.bar} data-soft={at > 2 || undefined}>
                    <span style={{ width: hidden ? 0 : `${(sales[i] / top) * 100}%`, transitionDelay: fresh ? `${late + 0.2}s` : "0s" }}>
                      {parts.map((p, k) => (
                        <span key={k} style={{ width: `${p}%` }} />
                      ))}
                    </span>
                  </span>
                  <span className={f.money}>
                    <Num value={hidden ? 0 : sales[i]} delay={fresh ? late + 0.2 : 0} />원
                  </span>
                  {won && (
                    <em key={deal.id} className={f.plus}>
                      +{DEAL / 10000}만
                    </em>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <Hand root={root} say="이름을 눌러 보세요" step={deal.id} wait={800} />
    </div>
  );
}
