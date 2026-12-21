import { getSlideHeroImage } from "../../data/awyProductMedia";
import { getProjectById } from "../../data/projects";
import { handleSectionClick } from "../../utils/scrollToSection";
import { brandLine } from "../../data/awyContent";
import { duoFeatures } from "../../data/awyDuoMedia";
import FramedCapture from "../FramedCapture";

const home = getSlideHeroImage(
  getProjectById("awy").showcase.slides.find((slide) => slide.id === "home"),
);
const duoHome = duoFeatures[0].views[0].screens.inside;

export default function LjbHero() {
  return (
    <section id="top" className="visual-hero" aria-labelledby="awy-heading">
      <div className="visual-hero__intro site-width">
        <p className="hero-category">A Social App for Connection</p>
        <h1 id="awy-heading" className="brand-line">
          {brandLine}
        </h1>
        <p className="visual-hero__description">
          Your people. Your conversations. Your space.
        </p>
        <div className="visual-hero__actions">
          <a
            href="#projects"
            onClick={handleSectionClick("projects")}
            className="story-cta"
          >
            Explore Awy <span aria-hidden="true">↓</span>
          </a>
          <a
            href="#get-involved"
            onClick={handleSectionClick("get-involved")}
            className="story-link"
          >
            Register Interest <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="development-badge">In development</p>
      </div>
      <div className="visual-hero__product" id="hero-screen">
        <div className="visual-hero__duo">
          <FramedCapture
            screenshot={{ ...duoHome, sizes: "(max-width: 767px) 78vw, 780px" }}
            priority
            showFullImage={false}
          />
        </div>
        <div className="visual-hero__phone">
          <FramedCapture
            screenshot={{ ...home, sizes: "(max-width: 900px) 22vw, 180px" }}
            priority
            showFullImage={false}
          />
        </div>
      </div>
    </section>
  );
}
