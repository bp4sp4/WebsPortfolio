"use client";

import { useCallback, useState } from "react";
import { contactInfo } from "@/data/profile";
import { useGoTo } from "@/components/home/useHomeMotion";
import s from "@/styles/contact.module.css";

export const EMAIL = contactInfo.email;
export const GITHUB = "https://github.com/bp4sp4";

export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      return true;
    } catch {
      return false;
    }
  }, []);
  return { copied, setCopied, copy };
}

export function ContactFoot({ email = true }: { email?: boolean }) {
  const goTo = useGoTo();
  return (
    <footer className={s.foot}>
      <span>© 2026 박상훈</span>
      <nav aria-label="연락처">
        {email && <a href={`mailto:${EMAIL}`}>{EMAIL}</a>}
        <a href={GITHUB} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="#top" onClick={(e) => goTo(e, "#top")}>
          맨 위로
        </a>
      </nav>
    </footer>
  );
}
