"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { projectDetails, projectIds, projects } from "@/data/data";
import { briefs, type Shot } from "@/data/briefs";
import { QUALITY } from "@/lib/image";
import sizes from "@/data/shot-sizes.json";
import { FROM_HOME_KEY } from "@/lib/nav";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { reduceMotion } from "@/components/home/useHomeMotion";
import s from "./detail.module.css";

const P = "/detail__main/page3imgs/";
const isLink = (u?: string): u is string => !!u && u !== "#";
const sizeOf = (file: string) => (sizes as Record<string, number[]>)[file] ?? [1600, 1000];

/** 상세 페이지. 보여줄 내용은 data/briefs.ts 에서만 고친다 */
export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const router = useRouter();
  const lenis = useLenis();
  const rootRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState<Shot | null>(null);

  const brief = briefs[id];
  const data = projectDetails[id];
  const meta = projects.find((p) => p.id === id);
  const next = projects.find((p) => p.id === projectIds[(projectIds.indexOf(id) + 1) % projectIds.length]);

  useEffect(() => {
    setZoom(null);
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [id, lenis]);

  // 크게 보기: 뒤 화면을 멈추고, 닫으면 눌렀던 화면으로 초점을 돌려준다
  useEffect(() => {
    if (!zoom) return;
    lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
      if (e.key === "Tab") e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      opener.current?.focus({ preventScroll: true });
    };
  }, [zoom, lenis]);

  /* 항상 홈 프로젝트 목록으로 나간다.
     history.back() 을 쓰면 "다음 프로젝트"로 넘어온 경우 이전 상세로 돌아가 버린다 */
  const goBack = () => {
    try {
      sessionStorage.removeItem(FROM_HOME_KEY);
    } catch {}
    router.push("/#projects");
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || reduceMotion()) return;

      const title = root.querySelector<HTMLElement>("[data-title]");
      const split = title ? new SplitText(title, { type: "lines", mask: "lines" }) : null;
      if (split) gsap.from(split.lines, { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.09 });
      gsap.from("[data-first]", { autoAlpha: 0, y: 24, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.25 });

      gsap.fromTo(
        "[data-cover] img",
        { scale: 1.06 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-cover]", start: "top bottom", end: "bottom 60%", scrub: true } }
      );
      // 소개 문장: 읽는 속도에 맞춰 글자가 또렷해진다 (메인 소개와 같은 움직임)
      gsap.from("[data-w]", {
        opacity: 0.16,
        stagger: 0.5,
        ease: "none",
        scrollTrigger: { trigger: "[data-intro]", start: "top 82%", end: "bottom 62%", scrub: 0.4 },
      });
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 44, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-phones]").forEach((el) => {
        gsap.from(el.children, { y: 90, duration: 1, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      return () => split?.revert();
    },
    { scope: rootRef, dependencies: [id], revertOnUpdate: true }
  );

  if (!brief || !data || !meta) {
    return (
      <div className={`${s.root} ${s.none}`}>
        <h1>없는 프로젝트입니다</h1>
        <Link href="/#projects" className={s.link}>
          프로젝트 목록 보기
        </Link>
      </div>
    );
  }

  const links = [
    { name: meta.app ? "App Store" : "사이트 보기", href: data.links.demo },
    { name: "Google Play", href: data.links.playStore },
    { name: "GitHub", href: data.links.github },
  ].filter((l): l is { name: string; href: string } => isLink(l.href));

  /** 누르면 크게 볼 수 있는 화면 한 장 */
  const picture = (shot: Shot, className: string, width: string) => {
    const [w, h] = sizeOf(shot[0]);
    return (
      <button
        key={shot[0]}
        type="button"
        className={className}
        // 원본이 작은 화면은 흐려지지 않을 만큼만 키운다
        style={w > 1300 && w < 2400 ? { maxWidth: Math.round(w / 1.65) } : undefined}
        aria-label={`${shot[1]} 크게 보기`}
        onClick={(e) => {
          opener.current = e.currentTarget;
          setZoom(shot);
        }}
      >
        <Image src={P + shot[0]} alt={shot[1]} width={w} height={h} sizes={width} quality={QUALITY} />
      </button>
    );
  };

  return (
    <div ref={rootRef} className={s.root} style={{ "--tint": meta.tint } as React.CSSProperties}>
      <button type="button" className={s.close} onClick={goBack} aria-label="프로젝트 목록으로 돌아가기">
        <i />
        <i />
      </button>

      <main>
        <header className={s.hero}>
          <h1 data-title className={s.title}>
            {data.title}
          </h1>
          <div className={s.lead}>
            <p data-first>{meta.headline}</p>
            {(links.length > 0 || brief.companyRepo) && (
              <p data-first className={s.links}>
                {links.map((l) => (
                  <a key={l.name} href={l.href} target="_blank" rel="noreferrer" className={s.link} data-stuckpoint-label={`${data.title} · ${l.name}`}>
                    {l.name} <span aria-hidden="true">↗</span>
                  </a>
                ))}
                {brief.companyRepo && <span className={s.locked}>회사 코드라 공개가 어려운 점 양해 부탁드립니다</span>}
              </p>
            )}
          </div>
        </header>

        <div data-cover className={`${s.cover} ${meta.app ? s.cover_app : ""}`}>
          <div>
            <Image src={P + brief.cover[0]} alt={brief.cover[1]} width={sizeOf(brief.cover[0])[0]} height={sizeOf(brief.cover[0])[1]} sizes="100vw" quality={QUALITY} priority />
          </div>
        </div>

        <section className={s.about}>
          <p data-intro className={s.intro}>
            {brief.intro.split(" ").map((w, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span data-w>{w}</span>
              </Fragment>
            ))}
          </p>
          <dl data-up className={s.facts}>
            <div>
              <dt>기간</dt>
              <dd>{data.period}</dd>
            </div>
            <div>
              <dt>참여</dt>
              <dd>{brief.team}</dd>
            </div>
            <div>
              <dt>기술</dt>
              <dd>{brief.stack}</dd>
            </div>
          </dl>
        </section>

        {brief.numbers && (
          <ul data-up className={s.numbers}>
            {brief.numbers.map((n) => (
              <li key={n.label}>
                <b>{n.value}</b>
                <span>{n.label}</span>
              </li>
            ))}
          </ul>
        )}

        {brief.scenes.map((c) => (
          <section key={c.title} className={s.scene}>
            <div data-up className={s.scene_head}>
              <h2>{c.title}</h2>
              <p>{c.text}</p>
            </div>
            {c.web && (
              <div data-up className={`${s.stage} ${c.web.length > 1 ? s.stage_pair : ""}`}>
                {c.web.map((x) => picture(x, s.web, c.web!.length > 1 ? "(max-width: 900px) 90vw, 44vw" : "(max-width: 900px) 92vw, 88vw"))}
              </div>
            )}
            {c.phones && (
              <div className={`${s.stage} ${s.stage_phones}`}>
                <div data-phones className={s.phones}>
                  {c.phones.map((x) => picture(x, s.phone, "(max-width: 900px) 60vw, 300px"))}
                </div>
              </div>
            )}
            {c.note && <p className={s.note}>{c.note}</p>}
          </section>
        ))}

        {brief.more && (
          <section data-up className={s.more}>
            <h2>이 밖의 기능</h2>
            <dl>
              {brief.more.map((m) => (
                <div key={m.group}>
                  <dt>{m.group}</dt>
                  {m.items.map((x) => (
                    <dd key={x}>{x}</dd>
                  ))}
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className={s.solved}>
          <h2 data-up>이렇게 풀었습니다</h2>
          {brief.solved.map((x) => (
            <article key={x.title} data-up>
              <h3>{x.title}</h3>
              <div>
                <p>{x.problem}</p>
                <p>{x.answer}</p>
              </div>
            </article>
          ))}
        </section>

        <section data-up className={s.role}>
          <h2>맡은 일</h2>
          <div>
            <ul>
              {brief.role.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            {brief.notice && <p className={s.note}>{brief.notice}</p>}
          </div>
        </section>

        {next && briefs[next.id] && (
          <Link href={`/project/${next.id}`} className={s.next} data-stuckpoint-label={`다음 프로젝트 · ${next.title}`}>
            <span>
              <small>다음 프로젝트</small>
              <b>{next.title}</b>
            </span>
            <i>
              <Image src={P + briefs[next.id].cover[0]} alt="" fill sizes="(max-width: 900px) 90vw, 40vw" quality={QUALITY} />
            </i>
          </Link>
        )}
      </main>

      {zoom && (
        <div className={s.zoom} role="dialog" aria-modal="true" aria-label={zoom[1]} onClick={() => setZoom(null)} data-lenis-prevent>
          <button ref={closeRef} type="button" className={s.close} aria-label="닫기">
            <i />
            <i />
          </button>
          {/* 원본 크기로 봐야 작은 글자가 읽힌다 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P + zoom[0]} alt={zoom[1]} />
        </div>
      )}
    </div>
  );
}
