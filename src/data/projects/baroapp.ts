import type { ProjectEntry } from "../types";

const P = "/detail__main/page3imgs/";
const APP_STORE = "https://apps.apple.com/kr/app/id6840857974";
const PLAY_STORE = "https://play.google.com/store/apps/details?id=kr.co.job24.baro";

export const project: ProjectEntry = {
  id: "baroapp",
  app: true,
  badge: "2인 개발 · 네이티브 전담",
  tint: "#dfe7f7",
  type: "company",
  title: "한평생 바로취업 앱",
  headline: "첫 커밋 2주 만에 앱스토어에 올린 취업 앱",
  date: "2026. 11. 30 ~ 진행 중",
  description:
    "운영 중인 바로취업 웹을 iOS·Android 앱으로 확장했습니다. Capacitor로 기존 Next.js 서비스를 앱에 담고, 웹뷰만으로 안 되는 소셜 로그인·PDF 저장·푸시·딥링크는 Swift와 Java로 직접 만들어 연결했습니다.",
  tags: ["Capacitor 8", "Next.js 16", "Swift · Java", "Firebase FCM", "Supabase"],
  gifImage: `${P}baroapp_cover.webp`,
  github: "#",
  demo: APP_STORE,
  detail: {
    period: "2026. 11. 30 ~ 진행 중",
    mainImage: `${P}baroapp_cover.webp`,
    images: [
      `${P}baroapp_cover.webp`,
      `${P}baroapp_splash.webp`,
      `${P}baroapp_onboard.webp`,
      `${P}baroapp_home.webp`,
      `${P}baroapp_result.webp`,
      `${P}baroapp_jobs.webp`,
      `${P}baroapp_benefits.webp`,
      `${P}baroapp_resume.webp`,
      `${P}baroapp_points.webp`,
      `${P}baroapp_big.webp`,
    ],
    overview: [
      "⚠️ 아래 화면은 가상의 회원 데이터로 동작하는 Mock 모드에서 앱과 같은 조건으로 캡처한 것입니다. 실제 회원 정보는 포함되어 있지 않습니다.",
      "바로취업은 중장년 구직자가 직업진단, 일자리, 지원금, 이력서를 한곳에서 해결하는 서비스입니다. 앱을 별도 코드로 만들지 않고 서버와 데이터를 웹과 공유하며, 앱에서 열렸을 때만 앱 전용 화면을 그리는 구조로 확장했습니다.",
      "덕분에 문구나 화면을 고치면 스토어 심사를 기다리지 않고 앱에 바로 반영됩니다. 대신 웹뷰가 하지 못하는 일은 네이티브 플러그인으로 하나씩 메웠습니다.",
    ],
    role: {
      type: "실무 프로젝트 (사내)",
      team: "2인 개발 · 앱 화면 UI는 팀원과 분담",
      parts: [
        "iOS·Android 네이티브 전담: Capacitor 구성, 카카오·네이버·애플 로그인과 인쇄 플러그인, 딥링크",
        "FCM 푸시: 기기 등록, 알림 권한 흐름, 관리자 발송과 푸시별 반응 집계",
        "일자리 지도, 당겨서 새로고침, PDF 저장, 교육포인트, 사장님 모드 구현",
        "앱 홈·일자리·지원금·이력서 화면은 팀원과 시안을 맞추며 함께 구현",
        "앱스토어·구글 플레이 심사 대응과 출시",
      ],
    },
    links: {
      github: "#",
      demo: APP_STORE,
      playStore: PLAY_STORE,
    },
    goals: [
      {
        icon: "fas fa-mobile-screen",
        title: "켜는 순간부터 앱처럼",
        description:
          "웹뷰는 처음 뜰 때 2초 남짓 걸립니다. 그동안 보이는 네이티브 정지 화면과 웹 스플래시를 같은 그림으로 맞춰 끊김 없이 이어지게 했습니다. 온보딩은 처음 설치했을 때만 나오고, 알림 허용 창은 사용자가 '알림 받기'를 눌렀을 때만 띄웁니다.",
        groups: [
          {
            title: "시작 화면",
            layout: "mobile",
            shots: [
              { src: `${P}baroapp_splash.webp`, caption: "스플래시 - 네이티브 화면과 같은 그림에서 물결만 이어짐" },
              { src: `${P}baroapp_onboard.webp`, caption: "첫 실행 온보딩 - 좌우로 밀어 넘기는 세 장" },
              { src: `${P}baroapp_home.webp`, caption: "홈 - 다섯 단계 중 지금 할 일 하나를 가장 크게" },
            ],
          },
        ],
      },
      {
        icon: "fas fa-route",
        title: "진단에서 지원까지 엄지 하나로",
        description:
          "진단 결과는 '지금 지원할 수 있는 직업'과 '자격을 따면 열리는 직업'으로 나눠 다음 행동을 바로 고르게 했습니다. 하단 탭 다섯 개 안에서 일자리, 지원금, 이력서를 오갑니다.",
        groups: [
          {
            title: "핵심 화면",
            layout: "mobile",
            shots: [
              { src: `${P}baroapp_result.webp`, caption: "직업진단 결과 - 적합도와 추천 이유를 함께 표시" },
              { src: `${P}baroapp_jobs.webp`, caption: "일자리 - 추천·가까운·최신·마감 순으로 전환" },
              { src: `${P}baroapp_benefits.webp`, caption: "지원금 - 2~3분 질문으로 받을 수 있는 제도 찾기" },
              { src: `${P}baroapp_resume.webp`, caption: "이력서 - AI 점검, PDF 저장, 메일로 보내기" },
              { src: `${P}baroapp_points.webp`, caption: "교육포인트 - 남은 활동과 받을 수 있는 포인트 안내" },
              { src: `${P}baroapp_big.webp`, tag: "큰 글씨", caption: "홈 상단 '가' 버튼 하나로 앱 전체 글씨를 키움" },
            ],
          },
        ],
      },
    ],
    technologies: [
      {
        category: "앱",
        items: [
          { name: "Capacitor 8", description: "iOS·Android 앱 구성, 네이티브와 웹 연결" },
          { name: "Swift", description: "애플·카카오·네이버 로그인, 인쇄, 딥링크, 밀어서 뒤로 가기" },
          { name: "Java", description: "카카오·네이버 로그인, 인쇄, 딥링크" },
          { name: "Firebase Cloud Messaging", description: "푸시 알림 수신과 서버 발송(HTTP v1)" },
        ],
      },
      {
        category: "화면 · 서버",
        items: [
          { name: "Next.js 16 · React 19", description: "앱 요청을 구분해 앱 전용 화면을 서버에서 렌더링" },
          { name: "TypeScript", description: "화면 계산 로직을 순수 함수로 분리해 단위 테스트" },
          { name: "Supabase", description: "웹과 공유하는 회원·공고·포인트 데이터" },
          { name: "카카오맵", description: "보이는 영역 기준으로 공고를 불러오는 일자리 지도" },
        ],
      },
    ],
    challenges: [
      {
        title: "웹뷰에서 동작하지 않는 PDF 저장",
        challenge:
          "이력서의 'PDF로 저장'은 웹에서 window.print로 동작했지만 앱 웹뷰는 이 호출을 받지 않아 버튼을 눌러도 반응이 없었습니다. 플러그인을 새로 넣어도 이미 설치된 옛 버전에는 적용되지 않는 문제도 있었습니다.",
        solution:
          "iOS와 Android의 인쇄창을 여는 플러그인을 각각 만들었습니다. 플러그인이 없는 옛 버전은 서버가 만든 10분짜리 인쇄 주소를 휴대폰 브라우저로 열어 대신합니다. 웹 코드가 플러그인 유무를 확인해 갈라지므로 앱을 업데이트하지 않은 사용자도 저장할 수 있습니다.",
      },
      {
        title: "앱에서 다시 입력해야 하는 소셜 로그인",
        challenge:
          "웹 로그인 화면을 그대로 띄우면 카카오톡이 설치된 휴대폰에서도 아이디와 비밀번호를 다시 입력해야 했습니다.",
        solution:
          "카카오·네이버·애플 SDK를 감싼 플러그인을 만들어 설치된 앱으로 바로 로그인하게 했습니다. 앱이 보낸 토큰은 서버가 우리 앱에서 발급된 것인지 다시 확인합니다. 사용자가 취소하면 그대로 멈추고, SDK 쪽 문제일 때만 웹 로그인으로 넘어가게 결과를 나눴습니다.",
      },
      {
        title: "스토어 심사 기준 맞추기",
        challenge:
          "구글 플레이에서 정부 지원금 정보의 출처가 드러나지 않는다는 이유로 반려됐습니다. 애플은 사용자가 올린 글의 신고·차단 수단과 외부 AI 전송 동의처럼 웹에서는 챙기지 않던 항목을 요구합니다.",
        solution:
          "지원금 화면에 원문 출처 링크와 '정부 기관이 아님' 안내를 넣어 다시 제출했습니다. 구인 글과 지원자 신고·차단, AI를 처음 쓸 때 묻는 전송 동의, 개인정보 매니페스트, 탈퇴 시 진단 기록 삭제까지 갖춰 두 스토어에 모두 게시했습니다.",
      },
      {
        title: "알림톡에서 앱 화면으로 바로 열기",
        challenge:
          "알림톡의 공고를 눌러도 앱이 첫 화면만 열면 사용자가 공고를 다시 찾아야 했습니다. 반대로 외부에서 받은 주소를 그대로 열면 엉뚱한 사이트로 보내질 위험이 있었습니다.",
        solution:
          "barojob:// 주소를 받아 해당 공고를 여는 딥링크를 iOS와 Android에 같은 규칙으로 구현했습니다. 허용한 문자로 된 우리 사이트 경로만 통과시키고, 푸시 알림에 담긴 주소도 같은 방식으로 검사합니다.",
      },
    ],
    changes: [
      {
        key: "접속 방법",
        before: "브라우저를 열고 주소나 검색으로 접속",
        after: "**앱스토어·구글 플레이**에서 설치하고 푸시와 알림톡으로 바로 진입",
      },
      {
        key: "로그인",
        before: "웹뷰 안에서 소셜 계정을 다시 입력",
        after: "설치된 **카카오톡·네이버 앱, Apple 계정**으로 바로 로그인",
      },
      {
        key: "PDF 저장",
        before: "앱에서 버튼을 눌러도 반응 없음",
        after: "휴대폰 인쇄창으로 저장, **옛 버전도 브라우저로 저장 가능**",
      },
      {
        key: "수정 반영",
        before: "앱을 따로 만들면 고칠 때마다 스토어 심사 대기",
        after: "웹 배포만으로 앱 화면까지 **심사 없이 반영**",
      },
    ],
    metrics: [
      { value: "2", label: "스토어 출시", icon: "fas fa-store" },
      { value: "14일", label: "첫 커밋부터 앱스토어 출시까지", icon: "fas fa-calendar" },
      { value: "4", label: "직접 만든 네이티브 플러그인", icon: "fas fa-plug" },
    ],
    outcome: [
      "2026년 11월 30일 첫 커밋 이후 14일 만인 12월 14일 앱스토어에 출시했고, 12월 21일 구글 플레이에도 게시했습니다. 웹과 앱이 한 코드베이스를 쓰므로 기능을 고치면 양쪽에 함께 반영됩니다.",
    ],
  },
};
