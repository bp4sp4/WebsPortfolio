"use client";

import { useRef } from "react";
import Image from "next/image";
import { projects } from "@/data/data";
import { QUALITY } from "@/lib/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { useOpenProject } from "./useOpenProject";
import w from "@/styles/work.module.css";

const P = "/detail__main/page3imgs/";

/** 보여줄 순서와 화면. 앱(shot 없음)은 휴대폰 화면으로 세로 칸을 채운다 */
const SHOTS: Record<string, string | null> = {
  baroapp: null,
  "korhrd-office": "office_v2_home.webp",
  baroemp: "job_v2_home.webp",
  "hanpyeong-lms": "site_l_home.webp",
  "hanpyungsaeng-edu": "site_y_home.webp",
  BaroCompany: "site_c_home.webp",
  Eduvisors: "site_e_home.webp",
};
const APP = ["baroapp_result.webp", "baroapp_home.webp", "baroapp_jobs.webp"];
const ORDER = Object.keys(SHOTS);
const LIST = projects.filter((p) => p.id in SHOTS).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

/** 눕혀 있을 때 장마다 떠 있는 높이. 서로 달라야 층이 생긴다 */
const LIFT = [150, 40, 190, 90, 220, 20, 130];

/** 눕혀 놓은 화면 일곱 장이 스크롤에 맞춰 일어서며 한 화면에 모두 정렬된다 */
export default function MainWork() {
  const root = useRef<HTMLElement>(null);
  const open = useOpenProject();

  useGSAP(
    () => {
      // 가로로 눕힌 휴대폰처럼 낮은 화면에서는 CSS 가 평범한 목록으로 바꾼다
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-height: 561px)", () => {
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 125%", scrub: 0.4 } });
        tl.fromTo("[data-wall]", { rotateX: 54, rotateZ: -32, scale: 1.5, yPercent: -4 }, { rotateX: 0, rotateZ: 0, scale: 1, yPercent: 0, duration: 1, ease: "power1.inOut" }, 0);
        gsap.utils.toArray<HTMLElement>("[data-pane]").forEach((el, i) => tl.fromTo(el, { z: LIFT[i % LIFT.length] }, { z: 0, duration: 0.9 }, 0));
        tl.fromTo("[data-label]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.8);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={w.wall} aria-labelledby="projects-title">
      {/* 메뉴와 상세에서 돌아올 때는 모두 정렬된 지점에 도착한다 */}
      <span id="projects" className={w.anchor} />
      <div className={w.wall_in}>
        <h2 id="projects-title" className={w.title}>
          프로젝트
        </h2>
        <div data-wall className={w.grid}>
          {LIST.map((p) => (
            <a key={p.id} data-pane href={`/project/${p.id}`} aria-label={`${p.title}. ${p.headline ?? ""}`} onClick={(e) => open(e, p.id)} className={SHOTS[p.id] ? "" : w.app} data-stuckpoint-label={`${p.title} · 목록`}>
              <span className={w.pic}>
                {SHOTS[p.id] ? (
                  <Image src={P + SHOTS[p.id]} alt="" fill style={p.id === "Eduvisors" ? { objectPosition: "56% top" } : undefined} sizes="(max-width: 900px) 70vw, 42vw" quality={QUALITY} />
                ) : (
                  <>
                    <span className={w.app_one}>
                      <Image src={`${P}baroapp_home.webp`} alt="" fill sizes="30vw" quality={QUALITY} />
                    </span>
                    <span className={w.app_trio}>
                      {APP.map((f) => (
                        <i key={f}>
                          <Image src={P + f} alt="" fill sizes="34vw" quality={QUALITY} />
                        </i>
                      ))}
                    </span>
                  </>
                )}
              </span>
              <span data-label className={w.text}>
                <b>{p.title}</b>
                <span>{p.headline}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
