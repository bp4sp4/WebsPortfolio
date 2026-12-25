import type { Metadata } from "next";
import type { ReactNode } from "react";
import { projectDetails, projects } from "@/data/projects";

/**
 * 상세 페이지는 클라이언트 컴포넌트라 metadata를 직접 내보낼 수 없어서,
 * 이 레이아웃에서 프로젝트별 탭 제목 · 공유 미리보기를 만든다.
 */
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  const d = projectDetails[id];
  if (!p || !d) return {};

  const title = `${p.title} | 박상훈 포트폴리오`;
  const description = p.headline ?? p.description;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `/project/${id}`,
      type: "article",
      images: [{ url: d.mainImage, alt: `${p.title} 메인 화면` }],
    },
  };
}

export default function ProjectLayout({ children }: { children: ReactNode }) {
  return children;
}
