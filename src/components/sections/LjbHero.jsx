import { handleSectionClick } from "../../utils/scrollToSection";
import { brandLine } from "../../data/awyContent";
import { homeScreens } from "../../data/awyWalkthrough";
import FramedCapture from "../FramedCapture";

export default function LjbHero() {
  return (
    <section id="top" className="visual-hero" aria-labelledby="awy-heading">
      <div className="visual-hero__grid site-width">
        <div className="visual-hero__copy">
          <p className="hero-category">A Social App for Connection</p>
          <h1 id="awy-heading" className="brand-line">
            {brandLine}
          </h1>
          <p className="visual-hero__description">
            Your people. Your conversations.
            <br />A Space that feels like you.
          </p>
          <div className="visual-hero__actions">
            <a
              href="#get-involved"
              onClick={handleSectionClick("get-involved")}
              className="story-cta"
            >
              Register Interest <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#projects"
              onClick={handleSectionClick("projects")}
              className="story-link"
            >
              Explore Awy <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="development-badge">In development</p>
          <p className="visual-hero__availability">
            External beta isn’t available yet.
          </p>
        </div>
        <div className="visual-hero__visual" id="hero-screen">
          <div className="visual-hero__duo">
            <FramedCapture
              screenshot={{
                ...homeScreens.wide,
                sizes: "(max-width: 1000px) 80vw, 570px",
              }}
              priority
              showFullImage={false}
            />
          </div>
          <div className="visual-hero__phone">
            <FramedCapture
              screenshot={{
                ...homeScreens.phone,
                sizes: "(max-width: 1000px) 20vw, 160px",
              }}
              priority
              showFullImage={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
