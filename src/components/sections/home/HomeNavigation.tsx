import { Header } from "@/components/common/header/Header";
import { HomeNavigationObserver } from "./HomeNavigationObserver";

export function HomeHeader() {
  return (
    <>
      <Header className="home-hero-header home-site-header" />
      <HomeNavigationObserver />
    </>
  );
}

export function HomeSystemsHeader() {
  return (
    <div className="home-systems-header-slot" aria-hidden="true">
      <Header compact className="home-systems-header" />
    </div>
  );
}
