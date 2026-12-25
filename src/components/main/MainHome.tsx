import HashScroll from "@/components/HashScroll";
import s from "@/styles/main.module.css";
import MainNav from "./MainNav";
import MainHero from "./MainHero";
import MainIntro from "./MainIntro";
import MainWork from "./MainWork";
import MainFeatures from "./MainFeatures";
import MainCareer from "./MainCareer";
import ContactType from "./contact/ContactType";

/** 메인 화면. 쌓이는 서비스 화면 → 문장 하나로 된 소개 → 눕혀 있다가 일어서는 프로젝트 화면 → 크게 잘라낸 기능 화면 순서로 이어진다 */
export default function MainHome() {
  return (
    <main className={s.main}>
      <HashScroll />
      <MainNav />
      <MainHero />
      <MainIntro />
      <MainWork />
      <MainFeatures />
      <MainCareer />
      <ContactType id="contact" />
    </main>
  );
}
