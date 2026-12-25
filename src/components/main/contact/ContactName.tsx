"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { projects } from "@/data/data";
import { gsap, useGSAP } from "@/lib/gsap";
import { reduceMotion } from "@/components/home/useHomeMotion";
import s from "@/styles/contact.module.css";
import { useOpenProject } from "../useOpenProject";
import { ContactFoot, EMAIL, useCopyEmail } from "./shared";

const P = "/detail__main/page3imgs/";

/** SANGHUN 일곱 글자와 프로젝트 일곱 개를 하나씩 짝짓는다. crop 은 글자 안에서 잘 보이는 부분만 세로로 자른 화면 */
const WORKS = [
  { c: "S", id: "baroapp", crop: "foot_app.webp" },
  { c: "A", id: "korhrd-office", crop: "foot_office.webp" },
  { c: "N", id: "baroemp", crop: "foot_job.webp" },
  { c: "G", id: "hanpyeong-lms", crop: "foot_lms.webp" },
  { c: "H", id: "hanpyungsaeng-edu", crop: "foot_edu.webp" },
  { c: "U", id: "BaroCompany", crop: "foot_corp.webp" },
  { c: "N", id: "Eduvisors", crop: "foot_edv.webp" },
].map((w) => ({ ...w, title: projects.find((p) => p.id === w.id)?.title ?? w.id }));

/** 이름 일곱 글자가 프로젝트 일곱 개를 들여다보는 창이 된다. 글자를 누르면 그 프로젝트로 간다 */
export default function ContactName({ id }: { id?: string }) {
  const root = useRef<HTMLElement>(null);
  const open = useOpenProject();
  const { copied, setCopied, copy } = useCopyEmail();
  const [at, setAt] = useState(0);
  const [near, setNear] = useState(false);
  const hold = useRef(false); // 마우스를 올려 둔 동안에는 넘어가지 않는다

  useEffect(() => {
    const el = root.current!;
    // 글자 속 화면은 푸터에 가까워졌을 때 불러온다
    const load = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        load.disconnect();
      },
      { rootMargin: "120% 0px" }
    );
    load.observe(el);
    let timer = 0;
    const play = new IntersectionObserver(
      ([e]) => {
        window.clearInterval(timer);
        if (e.isIntersecting && !reduceMotion()) timer = window.setInterval(() => !hold.current && setAt((v) => (v + 1) % WORKS.length), 1700);
      },
      { threshold: 0.35 }
    );
    play.observe(el);
    return () => {
      load.disconnect();
      play.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  useGSAP(
    () => {
      if (reduceMotion()) return;
      gsap.from("[data-l]", { yPercent: 112, duration: 1.1, stagger: 0.07, ease: "power4.out", scrollTrigger: { trigger: root.current, start: "top 50%", once: true } });
    },
    { scope: root }
  );

  return (
    <section id={id} ref={root} className={s.name} aria-label="연락">
      <p className={s.name_top}>
        <b>편하게 연락 주세요</b>
        웹 개발자 박상훈
      </p>
      <div className={s.letters} onPointerLeave={() => (hold.current = false)}>
        {WORKS.map((w, i) => (
          <a
            key={w.id}
            href={`/project/${w.id}`}
            aria-label={w.title}
            data-on={i === at || undefined}
            data-stuckpoint-label={`${w.title} · 이름 글자`}
            onClick={(e) => open(e, w.id)}
            onFocus={() => setAt(i)}
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              hold.current = true;
              setAt(i);
            }}
          >
            <span data-l>
              <b aria-hidden="true" style={{ backgroundImage: near ? `url(${P}${w.crop})` : undefined, "--d": `${i * -1.3}s` } as CSSProperties}>
                {w.c}
              </b>
            </span>
          </a>
        ))}
      </div>
      <button
        type="button"
        className={s.mail}
        aria-label={`메일 주소 ${EMAIL} 복사`}
        onClick={async () => {
          if (await copy()) setTimeout(() => setCopied(false), 2600);
          else window.location.href = `mailto:${EMAIL}`; // 복사를 막는 앱 안 브라우저용
        }}
      >
        <strong>{EMAIL}</strong>
        <span role="status">{copied ? "복사했습니다" : "누르면 복사됩니다"}</span>
      </button>
      <ContactFoot email={false} />
    </section>
  );
}
