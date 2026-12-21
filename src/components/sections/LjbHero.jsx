import ProductMedia from "../ProductMedia";
import { getSlideHeroImage } from "../../data/awyProductMedia";
import { getProjectById } from "../../data/projects";
import { handleSectionClick } from "../../utils/scrollToSection";
import { brandLine, platformRoadmap } from "../../data/awyContent";
import { duoFeatures } from "../../data/awyDuoMedia";
import FramedCapture from "../FramedCapture";

export default function LjbHero({ theme }) {
  const slides = getProjectById("awy").showcase.slides;
  const home = getSlideHeroImage(slides.find((slide) => slide.id === "home"));
  const duoHome = duoFeatures[0].views[0].screens.inside;

  return (
    <section
      id="top"
      className="visual-hero mx-auto max-w-6xl"
      aria-labelledby="awy-heading"
    >
      <div className="visual-hero__intro">
        <p className="development-badge">In development</p>
        <p className="story-kicker brand-line" style={{ color: theme.accent }}>
          {brandLine}
        </p>
        <h1 id="awy-heading">
          Your People.
          <br />
          Your Conversations.
          <br />
          <span style={{ color: theme.accent }}>Your Space.</span>
        </h1>
        <p className="visual-hero__description">
          Awy is a social app for Connections, conversations, and personal
          expression. We’re building it around chronological posts and separate
          consent choices for messaging and personal spaces.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#get-involved"
            onClick={handleSectionClick("get-involved")}
            className="story-cta"
          >
            Register Interest
          </a>
          <a
            href="#projects"
            onClick={handleSectionClick("projects")}
            className="story-link"
          >
            Explore Awy
          </a>
        </div>
        <p className="platform-roadmap">{platformRoadmap}</p>
        <p className="availability-note">External beta isn’t available yet.</p>
      </div>
      <div className="visual-hero__product" id="hero-screen">
        <div className="visual-hero__duo">
          <FramedCapture
            screenshot={duoHome}
            priority
            showFullImage={false}
            caption={false}
          />
        </div>
        <div className="visual-hero__phone">
          <ProductMedia screenshot={home} size="hero" priority decorative />
        </div>
      </div>
    </section>
  );
}
