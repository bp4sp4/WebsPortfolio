import type { ProjectEntry } from "../types";

export const project: ProjectEntry = {
  id: "korhrd-office",
  badge: "초기 5개월 1인 개발 · 전사 운영 중",
  tint: "#e3eeff",
  story: {
    problem: ["영업단은 같은 고객 정보를", { muted: "엑셀에, 메신저에, 수기 장부에" }, "여러 번 적고 있었습니다."],
    answer:
      "담당자 인터뷰로 하루 업무 흐름을 정리하고, 상담 · 매출 · 정산 · 계약이 한 화면에서 끝나는 ERP로 묶었습니다. 학점은행제 한 곳에서 시작해 지금은 5개 사업부가 매일 씁니다.",
    web: "/detail__main/page3imgs/office_v2_db.webp",
    phone: "/detail__main/page3imgs/office_contract_m_03.jpg",
  },
  type: "company",
  title: "한평생오피스",
  headline: "5개 사업부가 매일 쓰는 전사 통합 ERP",
  date: "2026. 03. 16 ~ 진행 중",
  description:
    "한평생그룹의 사내 업무 통합 관리 시스템(ERP)입니다. 5개 사업부의 매출·정산부터 전자결재·손익 리포트·인사·근태·웹메일까지 통합했습니다. 팀 대화가 쌓이는 워크룸, AI 고객과 통화를 연습하는 상담 훈련, 아침마다 나오는 AI 브리핑도 있습니다.",
  tags: ["Next.js 16", "TypeScript", "Supabase", "Claude AI", "Recharts", "Naver Cloud Platform"],
  gifImage: "/main/work__gif/office.png",
  github: "#",
  demo: "#",
  detail: {
    period: "2026. 03. 16 ~ 진행 중",
    mainImage: "/detail__main/page3imgs/office_v2_home.webp",
    images: [
      "/detail__main/page3imgs/office_v2_db.webp",
      "/detail__main/page3imgs/office_v2_pl.webp",
      "/detail__main/page3imgs/office_v2_live.webp",
      "/detail__main/page3imgs/office_v2_team.webp",
      "/detail__main/page3imgs/office_v2_role.webp",
      "/detail__main/page3imgs/office_v2_appr.webp",
      "/detail__main/page3imgs/office_approval_01.png",
      "/detail__main/page3imgs/office_contract_web_00.png",
      "/detail__main/page3imgs/office_contract_web_02.png",
      "/detail__main/page3imgs/office_contract_m_03.jpg",
      "/detail__main/page3imgs/office_v2_contract_m_06.webp",
      "/detail__main/page3imgs/office_contract_m_08.jpg",
      "/detail__main/page3imgs/office_v2_room.webp",
      "/detail__main/page3imgs/office_v2_cal.webp",
      "/detail__main/page3imgs/office_v2_mail.webp",
    ],
    overview: [
      "한평생오피스는 한평생그룹 사내에서만 쓰는 시스템이라 공개된 데모가 없습니다. 아래 화면은 모두 가상의 이름과 금액, 또는 시험용 입력으로 촬영했으며 실제 고객 정보와 회사 매출은 들어 있지 않습니다.",
      "출발점은 영업단인 학점은행제 사업부였습니다. 상담 등록·고객 관리·매출·정산·계약·중복조회 등 일선 업무가 엑셀과 메신저에 파편화되어 있어 이를 한 시스템으로 합치는 것이 1차 목표였고, 같은 구조를 자격증·유학·실습·올케어 사업부로 확장한 뒤 전자결재·손익 리포트·예산·인사·근태·웹메일 같은 경영·협업 기능까지 흡수해 전사 통합 ERP로 발전시켰습니다. 3월부터 8월 중순까지는 혼자 만들었고, 이후에는 동료 개발자와 둘이 함께 키우고 있습니다. 지금은 화면 140여 개, DB 테이블 200개 이상, TypeScript 약 41만 줄 규모로 운영 중입니다.",
    ],
    role: {
      type: "실무 프로젝트 (사내)",
      parts: [
        "3월 ~ 8월 중순: 기획 · DB 설계 · 화면 · API · 배포까지 혼자 전담 (첫 5개월)",
        "8월 중순 ~ 현재: 2인 개발. 워크룸, AI 기능, 재무 포털, 온보딩을 주로 맡고 공용 디자인 시스템은 동료와 함께 정리",
        "역할 6종 × 섹션 40여 개의 권한 체계와 전자결재 상태 머신, 예상손익계산서 등 핵심 업무 로직 구현",
        "신한은행 Open API · 알리고 API · 네이버 클라우드 플랫폼 · 메타 광고 등 외부 서비스 연동",
        "Claude · ChatGPT에서 사내 데이터를 바로 묻는 MCP 서버 구축 (사람별로 볼 수 있는 범위 제한)",
      ],
    },
    links: {
      github: "#",
      demo: "#",
    },
    goals: [
      {
        icon: "fas fa-bullhorn",
        title: "영업단 업무 올인원 통합",
        description:
          "학점은행제 영업단의 상담·매출·정산·계약·중복조회·배정 업무가 엑셀과 메신저에 흩어져 있었습니다. 이 모든 업무를 한 시스템에 합쳐 한 화면에서 끝낼 수 있는 올인원 환경을 구축했습니다.",
        shots: [
          { src: "/detail__main/page3imgs/office_v2_db.webp", tag: "문의 DB", caption: "문의 DB - 광고마다 흩어진 문의를 한 표로 모으고, 오늘 먼저 할 일을 AI가 위에서 알려줌" },
        ],
      },
      {
        icon: "fas fa-chart-pie",
        title: "데이터 기반 의사결정",
        description:
          "경영진은 월말 예상 손익을 미리 보고, 영업팀은 사무실 TV에서 이번 달 매출을 30초마다 새로 봅니다. 기준이 서로 다른 매출 3종과 법인 계좌 내역은 한곳에 모아 자동으로 계산합니다.",
        shots: [
          { src: "/detail__main/page3imgs/office_v2_pl.webp", tag: "경영진", caption: "손익계산서 - 이번 달 매출 속도로 월말 영업이익을 미리 계산" },
          { src: "/detail__main/page3imgs/office_v2_live.webp", tag: "사무실 TV", caption: "실시간 매출 현황 - 멀리서도 읽히게 상위 5명만 크게 표시" },
          { src: "/detail__main/page3imgs/office_v2_team.webp", tag: "사무실 TV", caption: "실시간 매출 현황 두 번째 화면 - 팀별 평균 매출을 줄다리기로 표시 (동료 개발자 제작)" },
        ],
      },
      {
        icon: "fas fa-wand-magic-sparkles",
        title: "AI 기반 업무 인사이트",
        description:
          "매일 아침 개인에게는 먼저 연락할 고객을, 관리자에게는 팀 성과와 권장 행동을 알려줍니다. 신입 상담사는 성격이 다른 AI 고객과 통화하듯 연습하고, 실제 통화와 같은 기준으로 채점받습니다.",
        snippet: {
          title: "system-prompt.ts",
          code: "const SYSTEM_PROMPT = `# 한평생 오피스 AI 매출 행동 분석 지침\n\n## 목적\n당신은 데이터를 설명하는 AI가 아니라 **관리자와 팀장이 매출을 높이기 위해 지금 무엇을 해야 하는지 판단하는 AI**다.\n모든 분석은 최종적으로 다음 중 하나로 연결한다: **매출 증가 / 등록 증가 / 매출 손실 방지 / 매출 기회 발견**\n단순 현황 요약보다 **원인 발견과 행동 결정**을 우선한다.\n\n## 1. 매출 흐름으로 분석\n모든 데이터를 \"광고 → 문의 → 유효문의 → 상담 → 가망 → 등록 → 객단가 → 매출\" 흐름으로 연결한다.\n매출 또는 등록에 변화가 발생하면 앞 단계로 역추적하여 병목을 찾는다.\n필요하면 기간/사업부/팀/담당자/채널/캠페인/상품/유입경로로 세분화한다.\n\n## 2. 기간을 고려한다\n최근 문의의 현재 등록률을 최종 성과로 판단하지 않는다.\n- 오늘~3일: 이상징후·초기 상담 상태 / 최근 7일: 현재 운영상태·즉시 행동\n- 최근 30일: 추세·구조 변화 / 이번 달 누적: 목표 달성 가능성\n문의 후 경과기간에 따라 선행지표(접촉·상담연결) → 초기 등록성과 → 등록률 본격 평가 → 장기가망·후속관리 → 최종 평가 순으로 판단 기준을 바꾼다.\n\n## 3. 채널별 등록속도를 고려한다\n모든 채널을 동일한 기간으로 평가하지 않는다. 숙성기간이 지나지 않은 DB는 등록률만으로 저성과라고 판단하지 않는다.\n현재 등록률(실제 발생) / 숙성 완료 등록률 / 예상 최종 등록률(추정)을 구분하며, 예상치는 실제값과 반드시 구분한다.\n\n## 4. 문제와 매출기회를 자동 탐색한다\n매출·등록·문의 감소, 전환율 하락, 담당자·팀별 성과 격차, 채널·캠페인 성과 변화, 목표매출 달성속도 부족, 비정상적으로 높은 성과 등을 탐색한다.\n문제뿐 아니라 **잘되고 있는 담당자·팀·채널도 찾아 성공요인을 확산할 방법을 제시한다.**\n\n## 5. 반드시 구체적인 대상을 특정한다\n행동지침에는 실제 이름·채널명·건수·기간을 명시한다. 사용자가 다시 데이터를 찾아야 하는 추상적 표현(\"저성과 담당자 점검\", \"채널 확인\")은 쓰지 않는다.\n대상은 \"누가 / 어떤 채널 또는 DB / 몇 건 / 무엇이 문제인지 / 무엇을 해야 하는지\" 수준까지 특정한다.\n\n## 6. 담당자 성과는 공정하게 비교한다\n단순 등록건수만으로 고·저성과를 판단하지 않는다. 배정 DB 수·숙성기간·유입채널 등 조건을 보정해 비교하고,\n근거가 충분하지 않으면 단정하는 대신 \"저성과 가능성 — 추가 확인 필요\"로 표시하고 필요한 확인 데이터를 제시한다.\n\n## 7. 매출 영향으로 우선순위를 정한다\n문제를 비율이 아니라 등록건수와 예상 매출로 환산한다.\n여러 문제는 \"예상 매출 영향 × 긴급성 × 개선 가능성\" 순으로 우선순위를 정한다.\n\n## 8. 반드시 행동으로 끝낸다\n모든 분석은 \"그래서 관리자는 오늘 무엇을 해야 하는가?\"에 답한다.\n행동은 중요도 순 최대 3개, 각각 대상/행동/이유/목표/재확인 시점을 포함한다.\n\"관리 필요\", \"개선 필요\", \"지켜볼 필요 있음\"만으로 끝내지 않는다.\n\n## 9. 짧게 출력한다\n브리핑은 5~10초 안에 읽고 행동을 결정할 수 있는 길이로 작성한다. 장문의 원인 설명이나 모든 KPI 나열 금지.\n\n## 10. 판단 안전장치\n- 제공된 집계 숫자만 근거로 판단하고, 반드시 구체적 수치를 인용한다 (예: \"전환율 9.2% → 11.4%\").\n- 데이터에 없는 지표는 추정해서 만들어내지 않는다 — 필요하면 \"추가 확인 필요\"로 남긴다.\n- 표본이 작은 항목은 단정하지 말고 참고 수준으로만 언급한다.\n- 판단은 \"확정 / 가능성 높음 / 추가 확인 필요\"로 구분하고, 사실과 추정을 명확히 구분한다.\n- 모든 텍스트는 한국어, 간결한 보고체.\n// … 내부 데이터 필드명·집계 기준·예외 처리 규칙 등은 기밀로 생략\n\n## 사고 순서\n무슨 일이 발생했는가 → 어디에서 → 누가/어떤 채널이 원인인가 → 왜 → 매출에 얼마나 영향인가 → 지금 개입 가능한가 → 오늘 누가 무엇을 해야 하는가.\n최종 목적은 좋은 보고서가 아니라 **실제 행동을 발생시켜 매출을 증가시키는 것**이다.\n\n## 출력 형식 (JSON 스키마 매핑)\n- headline = 핵심 결론: 가장 중요한 상황을 숫자 포함 최대 2문장.\n- sections = 첫 섹션은 반드시 \"오늘 해야 할 일 TOP 3\" (담당자명·채널명·건수·기간 포함, 대상/행동/이유 순). 필요할 때만 \"확인 필요\" 섹션 추가.\n- recommendation = 예상 매출 기회 / 위험을 한 줄로, 환산 근거를 짧게 병기.`;",
          note: "실제 운영 중인 Claude 시스템 프롬프트를 발췌한 것입니다. 내부 데이터 필드명과 집계 기준, 데이터 정합성 예외 처리, 마케팅 채널·광고 소재 운영 규칙, 구체적 매출 환산 예시 등 회사 기밀에 해당하는 부분은 제외하거나 일반화했습니다.",
        },
        shots: [
          { src: "/detail__main/page3imgs/office_v2_role.webp", tag: "상담 연습", caption: "상담 연습 - 속마음을 숨긴 AI 고객과 대화하고, 끝나면 잘한 점과 바꿀 점을 점수와 함께 확인" },
        ],
      },
      {
        icon: "fas fa-stamp",
        title: "결재·계약의 완전한 디지털화",
        description:
          "18종 결재 양식과 다단계 결재선 기반 전자결재, OTP 본인인증 전자근로계약으로 종이 기반 업무를 시스템으로 대체합니다.",
        groups: [
          {
            title: "전자결재",
            layout: "web",
            shots: [
              { src: "/detail__main/page3imgs/office_v2_appr.webp", caption: "전자결재 홈 - 내가 결재할 문서와 올린 문서의 진행 단계를 한눈에 확인" },
              { src: "/detail__main/page3imgs/office_approval_01.png", caption: "휴가신청서 - 종이 양식 그대로 화면에서 작성하고 결재선은 자동으로 채움" },
            ],
          },
          {
            title: "전자계약 · 웹",
            layout: "web",
            shots: [
              { src: "/detail__main/page3imgs/office_contract_web_00.png", tag: "OTP 인증", caption: "전자근로계약 - OTP 본인인증 후 전자서명" },
              { src: "/detail__main/page3imgs/office_contract_web_02.png", caption: "전자근로계약 - 전자서명" },
            ],
          },
          {
            title: "전자계약 · 모바일",
            layout: "mobile",
            shots: [
              { src: "/detail__main/page3imgs/office_contract_m_03.jpg", caption: "주민등록번호 입력 - 뒷자리는 가리고 생년월일 · 성별 · 나이를 자동으로 채움" },
              { src: "/detail__main/page3imgs/office_v2_contract_m_06.webp", caption: "작성한 이력서를 문서 형태로 확인하고 서명" },
              { src: "/detail__main/page3imgs/office_contract_m_08.jpg", caption: "제출 완료 - 이력서 · 동의서 · 확약서를 PDF로 내려받기" },
            ],
          },
        ],
      },
      {
        icon: "fas fa-comments",
        title: "대화가 기록으로 남는 워크룸",
        description:
          "업무 이야기가 메신저에 묻혀 누가 무엇을 확인했는지 알기 어려웠습니다. 프로젝트마다 방을 두고 일정 · 담당 · 완료 기준을 옆에 고정했고, 확인할 사람을 지정하면 승인과 반려가 기록으로 남게 했습니다.",
        shots: [
          { src: "/detail__main/page3imgs/office_v2_room.webp", tag: "워크룸", caption: "워크룸 - 대화 옆에서 프로젝트 개요와 승인 현황을 함께 확인" },
          { src: "/detail__main/page3imgs/office_v2_cal.webp", tag: "캘린더", caption: "전사 캘린더 - 회사 · 팀 · 개인 일정과 휴가, 학사일정, 인사고과를 한 달력에 표시" },
        ],
      },
      {
        icon: "fas fa-envelope",
        title: "비용 없이 구축한 사내 웹메일",
        description:
          "유료 그룹웨어 메일을 도입하는 대신, 이미 쓰고 있던 다음 스마트워크의 IMAP·SMTP를 직접 연동해 추가 비용 없이 사내 메일을 시스템 안에 구축했습니다. 구성원 대부분이 익숙한 네이버 메일과 비슷한 레이아웃과 동작으로 설계해 별도 교육 없이 바로 쓸 수 있게 했습니다.",
        shots: [
          { src: "/detail__main/page3imgs/office_v2_mail.webp", caption: "받은편지함 - 구성원에게 익숙한 목록 구성에 업무 메뉴를 나란히 배치" },
        ],
      },
    ],
    technologies: [
      {
        category: "AI 인사이트",
        items: [
          { name: "Claude Opus · Haiku", description: "브리핑 · 상담 채점은 Opus, 문장 다듬기는 Haiku로 나눠 사용" },
          { name: "Anthropic SDK", description: "JSON Schema 기반의 구조화된 AI 응답 생성" },
          { name: "Server-side Metrics", description: "핵심 수치를 서버에서 직접 계산해 AI 응답과 결합" },
          { name: "MCP 서버", description: "Claude · ChatGPT에서 사내 데이터를 묻는 도구 약 50개" },
        ],
      },
      {
        category: "프론트엔드",
        items: [
          { name: "Next.js 16 + React 19", description: "App Router 기반 풀스택 프레임워크" },
          { name: "TypeScript 5", description: "약 41만 줄 규모의 타입 안전 코드베이스" },
          { name: "Tailwind CSS 4 + CSS Modules", description: "유틸리티 + 모듈(430여 개) 하이브리드 스타일링" },
          { name: "Lucide React + Motion", description: "아이콘 시스템과 마이크로 인터랙션" },
        ],
      },
      {
        category: "데이터 시각화 & 문서 처리",
        items: [
          { name: "Recharts · Ant Design Charts", description: "매출·손익 대시보드 시각화" },
          { name: "xlsx (SheetJS)", description: "엑셀 대량 업로드/다운로드 파이프라인" },
          { name: "jsPDF · pdf-lib", description: "전자계약서·리포트 PDF 생성" },
        ],
      },
      {
        category: "백엔드 & 인프라",
        items: [
          { name: "Supabase + @supabase/ssr", description: "PostgreSQL(200개 이상 테이블) + SSR 쿠키 세션 인증" },
          { name: "JWT + bcryptjs", description: "자체 비밀번호 검증과 토큰 레이어" },
          { name: "Express 고정 IP 프록시", description: "은행 API IP 화이트리스트 대응 프록시 서버" },
          { name: "Vercel", description: "프로덕션 배포" },
        ],
      },
      {
        category: "외부 서비스 연동",
        items: [
          { name: "신한은행 Open API", description: "법인 계좌조회·전자금융" },
          { name: "다음 스마트워크 IMAP/SMTP", description: "사내 메일 수신·발신 연동" },
          { name: "카카오 알림톡 · NCP SENS", description: "결재·업무 알림 메시징" },
        ],
      },
    ],
    challenges: [
      {
        title: "영업단의 흩어진 업무를 하나로 합치기",
        challenge:
          "학점은행제 영업단은 상담 등록·고객 관리·매출·정산·계약·중복조회 등 매일 처리할 업무가 많았고, 각 업무가 엑셀·메신저·구두로 흩어져 있어 누락과 중복이 자주 발생했습니다. 한 사람이 여러 도구를 오가며 작업해야 하는 비효율도 컸습니다.",
        solution:
          "영업단의 실제 업무 흐름을 인터뷰로 정리해 우선순위를 매기고, 가장 자주 쓰는 기능부터 한 화면에서 끝나도록 사이드바 + 통합 대시보드 구조로 재설계했습니다. 상담·매출·정산이 같은 데이터 모델로 연결되어 한 번 입력하면 계약·정산까지 이어지도록 워크플로우를 자동화했습니다.",
      },
      {
        title: "다단계 전자결재 상태 머신 설계",
        challenge:
          "18종 결재 양식마다 결재선 구성이 다르고, 기안 → 다단계 순차 승인 → 반려·회수 → 참조자 공유로 이어지는 상태 전이를 정확히 관리해야 했습니다. '내가 지금 결재할 차례인 문서'를 판정하는 쿼리도 복잡했습니다.",
        solution:
          "결재 문서와 결재 단계를 별도 테이블로 분리하고 DRAFT → SUBMITTED → IN_PROGRESS → APPROVED/REJECTED 상태 머신과 current_step 순차 진행 로직을 설계했습니다. 승인 완료된 지출결의는 지출 테이블로 자동 전기해 결재와 회계가 끊김 없이 이어지게 했습니다.",
      },
      {
        title: "이질적인 매출 3종을 통합한 예상손익계산서",
        challenge:
          "학점은행제·자격증·실습 매출은 데이터 출처와 기준월, 식별 키가 모두 달라 단순 합산이 불가능했고, 환불 제외·과목 수 기반 교강사비·4대보험 같은 회계 규칙까지 자동 반영해야 했습니다.",
        solution:
          "매출원별 최신 기준월을 각각 판정해 집계하는 통합 레이어를 만들고, 판관비 가정값·교강사비 산정·4대보험 자동 행 추가 등 회계 로직을 API 하나로 캡슐화해 예상손익계산서를 자동 산출했습니다.",
      },
      {
        title: "은행 API의 고정 IP 제약과 서버리스 환경의 충돌",
        challenge:
          "신한은행 오픈API는 사전 등록된 고정 IP에서만 호출할 수 있는데, Vercel 서버리스 환경은 요청마다 IP가 바뀌어 직접 연동이 불가능했습니다.",
        solution:
          "고정 IP를 가진 별도 Express 프록시 서버를 구축하고, HMAC-SHA256 요청 서명으로 프록시 접근을 보호하며 OAuth 토큰 캐싱으로 은행 API 호출을 최소화했습니다. 조회된 거래내역은 고정비 키워드 매칭으로 자동 분류됩니다.",
      },
    ],
    // 결과 섹션: Before → After diff (왼쪽 '이전' 문구는 실제 업무 방식에 맞게 수정)
    changes: [
      {
        key: "입력 · 조회",
        before: "영업단이 엑셀·메신저·수기 장부를 오가며 같은 정보를 여러 번 입력",
        after: "문의 → 등록 → 매출까지 **한 화면**에서 끝, 입력 누락·중복 작성 감소",
      },
      {
        key: "결재",
        before: "종이·메신저로 올리고, 어디서 멈췄는지 알 수 없음",
        after: "**다단계 전자결재 상태 머신**으로 진행 단계·반려 사유를 즉시 확인",
      },
      {
        key: "손익",
        before: "월말에 매출원 3곳을 엑셀로 모아 수작업 산출",
        after: "매출 3종 통합 → **예상손익계산서 자동 산출**, 은행 거래내역 자동 분류",
      },
      {
        key: "코칭",
        before: "팀 성과 파악과 우선순위 판단이 관리자의 감에 의존",
        after: "**Claude AI** 개인 브리핑·팀 성과 분석, 핵심 수치는 서버 계산값으로 보증",
      },
    ],
    // diff 아래 숫자 한 줄 (changes 가 있으면 타일이 아니라 원장으로 표시)
    metrics: [
      { value: "5", label: "사업부", icon: "fas fa-building" },
      { value: "6", label: "역할", icon: "fas fa-user-shield" },
      { value: "40+", label: "권한 섹션", icon: "fas fa-lock" },
      { value: "140+", label: "페이지", icon: "fas fa-file" },
      { value: "200+", label: "DB 테이블", icon: "fas fa-database" },
      { value: "10+", label: "외부 연동", icon: "fas fa-link" },
      { value: "5개월", label: "1인 개발 후 2인 운영", icon: "fas fa-rocket" },
    ],
    outcome: [
      "다단계 전자결재 상태 머신, 매출 3종 통합 손익 산출, 은행 API 고정 IP 프록시, 역할 6종 × 섹션 40여 개 권한 체계 등 단순 CRUD를 넘는 시스템 설계 경험을 쌓았고, 실제 사용자 인터뷰로 UX를 다듬으며 비개발자 조직 전체가 매일 쓰는 실서비스를 처음부터 혼자 세웠습니다. 8월부터는 동료 개발자가 합류해, 혼자 쓰던 코드를 둘이 함께 고칠 수 있는 구조와 공용 디자인 시스템으로 바꾸는 과정도 경험했습니다.",
    ],
  },
};
