import HashScroll from '@/components/HashScroll';
import HomeNav from './HomeNav';
import HomeHero from './HomeHero';
import HomeIntro from './HomeIntro';
import HomeProjects from './HomeProjects';
import HomeCareer from './HomeCareer';
import HomeSkills from './HomeSkills';
import HomeProblems from './HomeProblems';
import HomeContact from './HomeContact';
import s from '@/styles/home.module.css';

// 이전 메인: 토스(toss.im) 스타일 라이트 테마 홈. app/page.tsx 에서 이 파일로 바꿔 끼우면 그대로 돌아온다
export default function OldHome() {
  return (
    <main className={s.home}>
      <HashScroll />
      <HomeNav />
      <HomeHero />
      <HomeIntro />
      <HomeProjects />
      <HomeProblems />
      <HomeCareer />
      <HomeSkills />
      <HomeContact />
    </main>
  );
}
