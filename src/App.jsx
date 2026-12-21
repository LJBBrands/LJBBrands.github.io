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
    const hash = window.location.hash.replace("#", "");
    if (!hash) return undefined;

    const timer = window.setTimeout(() => {
      scrollToSection(hash);
    }, 50);

    return () => window.clearTimeout(timer);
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
