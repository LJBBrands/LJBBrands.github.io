import { useState } from "react";
import ProductMedia from "../ProductMedia";
import { getSlideHeroImage } from "../../data/awyProductMedia";
import { getProjectById } from "../../data/projects";
import { handleSectionClick } from "../../utils/scrollToSection";
import { brandLine, platformRoadmap } from "../../data/awyContent";
import { duoFeatures } from "../../data/awyDuoMedia";
import FramedCapture from "../FramedCapture";
import { ipadViews } from "../../data/awyIpadMedia";
import { watchViews } from "../../data/awyWatchMedia";

export default function LjbHero({ theme, device }) {
  const slides = getProjectById("awy").showcase.slides;
  const choices = ["home", "canvas", "private-connection"].map((id) =>
    slides.find((slide) => slide.id === id),
  );
  const [selected, setSelected] = useState(0);
  const labels = ["Your Space", "Your Canvas", "Your Strings"];
  const duoHome = duoFeatures[0].views[0].screens.inside;
  return (
    <section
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
      <div
        className={
          device === "air"
            ? "visual-hero__product"
            : "visual-hero__product visual-hero__product--wide"
        }
        id="hero-screen"
        aria-live="polite"
      >
        {device === "air" ? (
          <div className="visual-hero__phone">
            <ProductMedia
              screenshot={getSlideHeroImage(choices[selected])}
              size="hero"
              priority
            />
          </div>
        ) : null}
        {device === "duo" ? (
          <FramedCapture screenshot={duoHome} priority showFullImage={false} />
        ) : null}
        {device === "ipad" ? (
          <FramedCapture
            screenshot={ipadViews[0].screenshot}
            priority
            showFullImage={false}
          />
        ) : null}
        {device === "watch" ? (
          <div className="watch-preview">
            <FramedCapture
              screenshot={watchViews[0].screenshot}
              priority
              showFullImage={false}
            />
          </div>
        ) : null}
        {device === "air" ? (
          <div
            className="visual-hero__choices"
            role="group"
            aria-label="Explore Awy screens"
          >
            {choices.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-pressed={selected === index}
                aria-controls="hero-screen"
                onClick={() => setSelected(index)}
              >
                {labels[index]}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
