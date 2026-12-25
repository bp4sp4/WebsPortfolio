"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import Image from "next/image";
import { QUALITY } from "@/lib/image";
import { useRouter } from "next/navigation";
import { projects } from "@/data/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { intro } from "@/lib/intro";
import { FROM_HOME_KEY } from "@/lib/nav";
import { reduceMotion } from "@/components/home/useHomeMotion";
import s from "@/styles/main.module.css";

const P = "/detail__main/page3imgs/";

/** 만든 순서대로 쌓는다 (첫 프로젝트 2025. 12 시작 → 마지막 앱 2026. 12 출시). 마지막은 휴대폰 */
const PILE = [
  { id: "BaroCompany", img: "site_c_home.webp", from: [-1, -0.5] },
  { id: "korhrd-office", img: "office_v2_home.webp", from: [1, -0.6] },
  { id: "hanpyungsaeng-edu", img: "site_y_home.webp", from: [1, 0.2] },
  { id: "hanpyeong-lms", img: "site_l_home.webp", from: [-1, 0.7] },
  { id: "Eduvisors", img: "site_e_cmp.webp", from: [1, 0.8] },
  { id: "baroemp", img: "job_v2_home.webp", from: [-0.4, 1.1] },
  { id: "baroapp", img: "baroapp_home.webp", from: [0.1, 1.2] },
].flatMap((c) => {
  const p = projects.find((x) => x.id.toLowerCase() === c.id.toLowerCase());
  return p ? [{ ...c, id: p.id, title: p.title, app: p.app }] : [];
});
const LAST = PILE.length - 1;

const STORES = [
  { name: "App Store", href: "https://apps.apple.com/kr/app/id6840857974" },
  { name: "Google Play", href: "https://play.google.com/store/apps/details?id=kr.co.job24.baro" },
];

/** 화면이 내려앉는 시각(초). 뒤로 갈수록 빨라지고, 마지막 앱 앞에서 한 박자 쉰다 */
const BEATS = [0.3, 0.85, 1.25, 1.57, 1.83, 2.05, 2.65];

// 새로고침하면 다시 재생하고, 상세에 갔다 돌아왔을 때는 완성된 화면부터 보여준다
let played = false;

/** 첫 화면 — 서비스 화면이 하나씩 날아와 쌓이는 만큼 숫자가 올라간다. 클릭하거나 스크롤하면 바로 완성된다 */
export default function MainHero() {
  const rootRef = useRef<HTMLElement>(null);
  const router = useRouter();

  // HashScroll("/#projects" 로 돌아오기)이 이 신호를 기다린다
  useEffect(() => {
    intro.finish();
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const q = gsap.utils.selector(rootRef);
      const cards = q("[data-card]") as HTMLElement[];
      const names = q("[data-name]") as HTMLElement[];
      const still = reduceMotion();

      // 마우스를 움직이면 앞에 있는 화면일수록 크게 따라 움직인다
      let offDrift = () => {};
      if (!still && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const to = (q("[data-drift]") as HTMLElement[]).map((el, i) => ({
          x: gsap.quickTo(el, "x", { duration: 1, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1, ease: "power3.out" }),
          far: 6 + i * 4,
        }));
        const move = (e: globalThis.MouseEvent) => {
          const mx = e.clientX / window.innerWidth - 0.5;
          const my = e.clientY / window.innerHeight - 0.5;
          to.forEach((t) => {
            t.x(-mx * t.far * 2);
            t.y(-my * t.far * 2);
          });
        };
        root.addEventListener("mousemove", move);
        offDrift = () => root.removeEventListener("mousemove", move);
      }

      const reel = (n: number) => (-100 * n) / PILE.length;
      gsap.set(cards, { autoAlpha: 1 });
      if (still || played || window.scrollY > 40 || window.location.hash.length > 1) {
        played = true;
        gsap.set(q("[data-reel]"), { yPercent: reel(LAST) });
        gsap.set(q("[data-end]"), { autoAlpha: 1 });
        return offDrift;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          played = true;
        },
      });
      cards.forEach((card, i) => {
        const t = BEATS[i];
        const [fx, fy] = PILE[i].from;
        tl.from(
          card,
          {
            x: () => fx * window.innerWidth,
            y: () => fy * window.innerHeight,
            rotation: fx * 38,
            scale: 1.35,
            duration: i === LAST ? 0.75 : 0.5,
            ease: i === LAST ? "back.out(1.3)" : "power3.out",
          },
          t
        );
        const hit = t + (i === LAST ? 0.28 : 0.2);
        if (i) {
          tl.to(q("[data-reel]"), { yPercent: reel(i), duration: 0.28, ease: "back.out(1.8)" }, hit);
          // 내려앉는 순간 아래에 깔린 화면들이 살짝 눌린다
          tl.to(cards.slice(0, i), { scale: 0.965, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.out" }, hit);
          tl.set(names[i - 1], { autoAlpha: 0 }, hit);
        }
        tl.set(names[i], { autoAlpha: 1 }, hit);
      });
      tl.set(names[LAST], { autoAlpha: 0 }, 3.75).fromTo(
        q("[data-end]"),
        { y: 22, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" },
        3.75
      );

      // 기다리지 않고 넘기기
      const onClick = (e: Event) => {
        if (played) return;
        e.preventDefault();
        e.stopPropagation();
        tl.progress(1);
      };
      const onScroll = () => window.scrollY > 40 && !played && tl.progress(1);
      root.addEventListener("click", onClick, true);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        offDrift();
        root.removeEventListener("click", onClick, true);
        window.removeEventListener("scroll", onScroll);
      };
    },
    { scope: rootRef }
  );

  const open = (e: MouseEvent<HTMLElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    try {
      sessionStorage.setItem(FROM_HOME_KEY, "1");
    } catch {}
    router.push(`/project/${id}`);
  };

  return (
    <header id="top" ref={rootRef} className={s.hero}>
      <h1 className={s.sr}>1년 만에 서비스 {PILE.length}개를 출시한 프론트엔드 개발자 박상훈</h1>

      <div className={s.hero_text} aria-hidden="true">
        <p className={s.hero_big}>
          <span>1년 만에</span>
          <span>
            <i className={s.digit}>
              <i data-reel>
                {PILE.map((c, i) => (
                  <b key={c.id}>{i + 1}</b>
                ))}
              </i>
            </i>
            개 출시
          </span>
        </p>
        <p className={s.hero_now}>
          {PILE.map((c) => (
            <span key={c.id} data-name>
              {c.title}
            </span>
          ))}
          <span data-end>사내 ERP부터 취업 앱까지</span>
        </p>
      </div>

      <div className={s.pile}>
        {PILE.map((c, i) => (
          <div key={c.id} data-card className={`${s.card} ${s[`card_${i + 1}`]}`}>
            <div data-drift>
              <a href={`/project/${c.id}`} onClick={(e) => open(e, c.id)} aria-label={`${c.title} 자세히 보기`} data-stuckpoint-label={`${c.title} · 첫 화면`}>
                <Image quality={QUALITY}
                  src={P + c.img}
                  alt=""
                  fill
                  priority={i === LAST}
                  loading={i === LAST ? undefined : "eager"}
                  sizes={c.app ? "(max-width: 900px) 50vw, 360px" : "(max-width: 900px) 60vw, 34vw"}
                />
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className={s.hero_foot}>
        <p className={s.me}>
          프론트엔드 개발자 <b>박상훈</b>
        </p>
        <p data-end className={s.stores}>
          <span>화면 속 앱</span>
          {STORES.map((x) => (
            <a key={x.name} className={s.store} href={x.href} target="_blank" rel="noreferrer" data-stuckpoint-label={`히어로 · ${x.name}`}>
              {x.name} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </p>
      </div>

      {/* 자바스크립트가 꺼져 있으면 완성된 화면을 바로 보여준다 */}
      <noscript>
        <style>{`[data-card],[data-end]{visibility:visible!important;opacity:1!important}[data-reel]{transform:translateY(${(-100 * LAST) / PILE.length}%)}`}</style>
      </noscript>
    </header>
  );
}
