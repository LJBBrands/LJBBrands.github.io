import { useState } from "react";
import ProductMedia from "../ProductMedia";
import { getSlideHeroImage } from "../../data/awyProductMedia";
import { getProjectById } from "../../data/projects";
import { handleSectionClick } from "../../utils/scrollToSection";
import { brandLine, platformRoadmap } from "../../data/awyContent";

export default function LjbHero({ theme }) {
  const slides = getProjectById("awy").showcase.slides;
  const choices = ["home", "canvas", "private-connection"].map((id) =>
    slides.find((slide) => slide.id === id),
  );
  const [selected, setSelected] = useState(0);
  const labels = ["Your Space", "Your Canvas", "Your Strings"];
  return (
    <section id="top" className="visual-hero mx-auto max-w-6xl scroll-mt-24">
      <div className="visual-hero__intro">
        <p className="development-badge">In development</p>
        <p className="story-kicker" style={{ color: theme.accent }}>
          A SOCIAL APP FOR CONNECTION
        </p>
        <h1>
          Your People.
          <br />
          Your Conversations.
          <br />
          <span style={{ color: theme.accent }}>Your Space.</span>
        </h1>
        <p className="visual-hero__description">
          A calmer place for your Connections, conversations, and personal
          expression. Awy is being built around chronological content and
          separate consent choices for messaging and personal spaces.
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
        <p className="brand-line">{brandLine}</p>
        <p className="platform-roadmap">{platformRoadmap}</p>
        <p className="availability-note">External beta isn’t available yet.</p>
      </div>
      <div className="visual-hero__product">
        <div id="hero-screen" className="visual-hero__phone" aria-live="polite">
          <ProductMedia
            screenshot={getSlideHeroImage(choices[selected])}
            size="hero"
            priority
          />
        </div>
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
      </div>
    </section>
  );
}
