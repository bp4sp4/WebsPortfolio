"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useOpenProject } from "./useOpenProject";
import MapDemo from "./features/MapDemo";
import PointDemo from "./features/PointDemo";
import RankDemo from "./features/RankDemo";
import TalkDemo from "./features/TalkDemo";
import SignDemo from "./features/SignDemo";
import LessonDemo from "./features/LessonDemo";
import f from "@/styles/features.module.css";

/** 직접 만든 기능만 고른다(커밋 기록 기준). 지도는 실제 화면이고 나머지는 핵심 동작만 작게 옮긴 것이다 */
const FEATURES = [
  { id: "baroemp", Demo: MapDemo, title: "공고 6만 건을 지도 한 장에서", sub: "한평생 바로취업 · 서울 검색 약 0.5초" },
  { id: "baroapp", Demo: PointDemo, title: "할 일을 하면 쌓이는 포인트", sub: "한평생 바로취업 앱 · iOS, Android" },
  { id: "korhrd-office", Demo: RankDemo, title: "사무실 TV로 보는 매출 순위", sub: "한평생오피스 · 30초마다 새로 불러오기" },
  { id: "korhrd-office", Demo: TalkDemo, title: "AI 고객과 상담 연습, 바로 채점", sub: "한평생오피스 · Claude" },
  { id: "korhrd-office", Demo: SignDemo, title: "휴대폰으로 끝내는 전자계약", sub: "한평생오피스 · 교·강사 계약" },
  { id: "hanpyeong-lms", Demo: LessonDemo, title: "진도가 차면 열리는 시험", sub: "한평생 직업훈련 · 온라인 강의실" },
];

/** 그 자리에서 만져볼 수 있는 기능 여섯 개. 만지지 않아도 화면에 보이는 동안 저절로 움직인다 */
export default function MainFeatures() {
  const root = useRef<HTMLElement>(null);
  const open = useOpenProject();

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-feat]").forEach((el, i) => {
          gsap.fromTo(el.firstElementChild, { y: i % 2 ? 120 : 50 }, { y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: 0.5 } });
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="features" ref={root} className={f.features} aria-labelledby="features-title">
      <h2 id="features-title">직접 눌러 보세요</h2>
      <p className={f.lead}>실제로 만든 기능을 작게 옮겼습니다. 이름과 금액은 가상입니다.</p>
      <div className={f.grid}>
        {FEATURES.map(({ id, Demo, title, sub }) => (
          <div key={title} data-feat>
            <div>
              <div className={f.pic}>
                <Demo />
              </div>
              <a href={`/project/${id}`} onClick={(e) => open(e, id)} data-stuckpoint-label={`${title} · 기능`}>
                <b>{title}</b>
                <small>{sub}</small>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
