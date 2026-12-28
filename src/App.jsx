import { useEffect } from "react";
import SiteNav from "./components/SiteNav";
import LjbHero from "./components/sections/LjbHero";
import Interest from "./components/sections/Interest";
import Questions from "./components/sections/Questions";
import Projects from "./components/sections/Projects";
import SiteFooter from "./components/sections/SiteFooter";
import { ljbTheme } from "./data/ljbTheme";
import { scrollToSection } from "./utils/scrollToSection";

export default function App() {
  useEffect(() => {
    const previousDeviceLinks = {
      "iphone-air": "top",
      "iphone-duo": "top",
      "ipad-pro": "studio",
      "apple-watch": "get-involved",
    };
    let timer;
    const followHash = () => {
      const hash = window.location.hash.replace("#", "");
      window.clearTimeout(timer);
      if (!hash) return;
      timer = window.setTimeout(() => {
        scrollToSection(previousDeviceLinks[hash] ?? hash);
      }, 50);
    };
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", followHash);
    };
  }, []);

  return (
    <div className="site-shell">
      <div id="site-content">
        <SiteNav theme={ljbTheme} />
        <div id="site-main">
          <main>
            <LjbHero />
            <Projects />
            <Questions />
            <Interest />
          </main>
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}
