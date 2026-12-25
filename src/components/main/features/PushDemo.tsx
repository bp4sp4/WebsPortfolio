"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import f from "@/styles/features.module.css";
import { Hand, useAutoplay } from "./shared";

const KINDS = [
  { name: "일자리", text: "오늘 새로 올라온 서울 요양보호사 공고를 확인해 보세요" },
  { name: "지원금", text: "지금 신청할 수 있는 지원금이 새로 열렸어요" },
  { name: "상담", text: "내일 오전 10시에 취업 상담이 있어요" },
];

const clock = (d: Date) => ({
  day: d.toLocaleDateString("ko-KR", { month: "long", day: "numeric", weekday: "long" }),
  time: `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`,
});

/** 관리자 푸시 발송 화면. 보내면 옆 휴대폰 잠금화면에 바로 도착한다 */
export default function PushDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState(0);
  const [text, setText] = useState(KINDS[0].text);
  const [sent, setSent] = useState<{ id: number; text: string }[]>([]);
  const [fresh, setFresh] = useState(true);

  // 잠금화면 시계는 보는 사람의 지금 시각. 서버와 어긋나지 않게 화면이 뜬 뒤에 채운다
  const [now, setNow] = useState({ day: "\u00a0", time: "\u00a0" });
  useEffect(() => {
    const set = () => setNow(clock(new Date()));
    set();
    const id = window.setInterval(set, 10000);
    return () => window.clearInterval(id);
  }, []);

  const choose = (i: number) => {
    setKind(i);
    setText(KINDS[i].text);
    setFresh(true);
  };
  const send = () => {
    if (!text.trim()) return;
    setSent((s) => [{ id: (s[0]?.id ?? 0) + 1, text }, ...s].slice(0, 3));
    setFresh(false);
  };
  const next = (kind + 1) % KINDS.length;
  const stop = useAutoplay(root, () => (fresh ? send() : choose(next)), 1900);
  const count = sent[0]?.id ?? 0;

  return (
    <div ref={root} className={f.push}>
      <div className={f.form}>
        <p className={f.label}>
          <b>앱 알림 보내기</b>
        </p>
        <div className={f.kinds} role="group" aria-label="알림 종류">
          {KINDS.map((k, i) => (
            <button
              key={k.name}
              type="button"
              aria-pressed={i === kind}
              data-aim={!fresh && i === next ? 0.6 : undefined}
              onClick={() => {
                stop();
                choose(i);
              }}
            >
              {k.name}
            </button>
          ))}
        </div>
        <textarea
          value={text}
          maxLength={50}
          spellCheck={false}
          aria-label="보낼 내용"
          onFocus={stop}
          onChange={(e) => {
            stop();
            setFresh(true);
            setText(e.target.value.replace(/\n/g, " "));
          }}
        />
        <button
          type="button"
          className={f.send}
          disabled={!text.trim()}
          data-aim={fresh ? 0.62 : undefined}
          onClick={() => {
            stop();
            send();
          }}
        >
          보내기
        </button>
      </div>
      <div className={`${f.lock} ${count ? f[`buzz_${count % 2}`] : ""}`}>
        <p>{now.day}</p>
        <strong>{now.time}</strong>
        <ul aria-live="polite">
          {sent.map((m, i) => (
            <li key={m.id}>
              <Image src="/detail__main/page3imgs/baroapp_icon.webp" alt="" width={80} height={80} />
              <span>
                <b>
                  한평생 바로취업 <small>{i ? "방금 전" : "지금"}</small>
                </b>
                {m.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Hand root={root} say="눌러서 보내 보세요" step={`${count}-${kind}`} />
    </div>
  );
}
