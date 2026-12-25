"use client";

import type { MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { FROM_HOME_KEY } from "@/lib/nav";

/** 메인에서 상세로 이동한다. 상세의 뒤로가기가 메인으로 돌아오도록 표시를 남긴다 */
export function useOpenProject() {
  const router = useRouter();
  return (e: MouseEvent<HTMLElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    try {
      sessionStorage.setItem(FROM_HOME_KEY, "1");
    } catch {}
    router.push(`/project/${id}`);
  };
}
