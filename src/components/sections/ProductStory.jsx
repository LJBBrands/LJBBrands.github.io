import { useRef, useState } from "react";
import ProductMedia from "../ProductMedia";
import { getSlideStoryImage } from "../../data/awyProductMedia";
import { getProjectById } from "../../data/projects";
import { handleSectionClick } from "../../utils/scrollToSection";

const chapters = [
  {
    id: "home",
    label: "HOME",
    title: "Your Starting Point in Awy.",
    description:
      "Your Space brings your Profile, Connections, Statistics and Profile Studio together above the Notification Hub. Canvas sits below, with room for personal expression.",
    detail: "Your identity and activity, brought together.",
    link: "Stay Connected",
  },
  {
    id: "community",
    label: "SPACES",
    title: "A Place for What Brings You Together.",
    description:
      "Start in Spaces to discover Lounges around shared interests. Find a community where the conversation already has something in common.",
    detail:
      "Challenges and Events shown here are design previews with sample data.",
    link: "Find Your People",
  },
  {
    id: "private-connection",
    label: "STRINGS",
    title: "A Place for Personal Conversations.",
    description:
      "Strings bring your one-to-one conversations together in a dedicated space, with recent conversations close at hand.",
    detail: "Development preview shown with a pending messaging request.",
    link: "Connect on Your Terms",
  },
  {
    id: "canvas",
    label: "CANVAS",
    title: "A Little Room for Self-Expression.",
    description:
      "Canvas gives personal expression its own area within Home, beneath the Notification Hub. The Express Yourself composer and your posts sit together.",
    detail: "Your Canvas. Room to express yourself.",
    link: "Explore Your Canvas",
  },
  {
    id: "ripple",
    label: "RIPPLE",
    title: "A Place for Your Ideas.",
    description:
      "Ripple is being built for original writing and sharing links to stories that matter to you. Give your idea a title, write a short article, or add an external link.",
    detail:
      "Writing interface preview · Up to 500 words. Publishing and the reading feed are still being validated.",
    link: "Follow Awy’s Development",
  },
];

export default function ProductStory({ theme }) {
  const slides = getProjectById("awy").showcase.slides;
  const [selected, setSelected] = useState(0);
  const [selectedViews, setSelectedViews] = useState({});
  const pointerStart = useRef(null);
  const select = (index) =>
    setSelected(Math.max(0, Math.min(chapters.length - 1, index)));
  const endSwipe = (event) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (
      event.target.closest("button") ||
      !start ||
      start.id !== event.pointerId
    )
      return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      select(selected + (dx < 0 ? 1 : -1));
    }
  };
  return (
    <section
      className="product-story glass-panel mx-auto max-w-6xl"
      aria-roledescription="carousel"
      aria-label="What you can do with Awy"
    >
      <div
        className="feature-picker"
        role="group"
        aria-label="Choose an Awy feature"
      >
        {chapters.map((chapter, index) => (
          <button
            key={chapter.id}
            type="button"
            aria-pressed={index === selected}
            aria-controls={`feature-${chapter.id}`}
            onClick={() => select(index)}
          >
            {chapter.id === "community"
              ? "Spaces"
              : chapter.label.charAt(0) + chapter.label.slice(1).toLowerCase()}
          </button>
        ))}
      </div>
      {chapters.map((chapter, index) => {
        const slide = slides.find((item) => item.id === chapter.id);
        const views = slide.storyViews ?? [
          {
            id: chapter.id,
            label: slide.eyebrow,
            image: getSlideStoryImage(slide),
          },
        ];
        const view =
          views.find((item) => item.id === selectedViews[chapter.id]) ??
          views[0];
        const screenshot = view.image;
        return (
          <article
            key={chapter.id}
            id={`feature-${chapter.id}`}
            hidden={selected !== index}
            className="story-chapter"
            aria-label={`${chapter.label} preview, ${index + 1} of ${chapters.length}`}
            aria-roledescription="slide"
          >
            <div className="story-chapter__copy">
              <p className="story-kicker" style={{ color: theme.accent }}>
                {String(index + 1).padStart(2, "0")} / {chapter.label}
              </p>
              <h2>{view.title ?? chapter.title}</h2>
              <p className="story-chapter__description">
                {view.description ?? chapter.description}
              </p>
              <p className="story-chapter__detail">
                {view.detail ?? chapter.detail}
              </p>
              <p className="feature-preview-note">
                App in development · UI preview
              </p>
              <a
                href="#get-involved"
                onClick={handleSectionClick("get-involved")}
                className="story-link"
              >
                {chapter.link}
              </a>
            </div>
            {screenshot ? (
              <div
                className="story-chapter__visual"
                onPointerDown={(event) => {
                  pointerStart.current = null;
                  if (event.target.closest("button")) return;
                  pointerStart.current = {
                    id: event.pointerId,
                    x: event.clientX,
                    y: event.clientY,
                  };
                }}
                onPointerUp={endSwipe}
                onPointerCancel={() => {
                  pointerStart.current = null;
                }}
              >
                <div id={`feature-${chapter.id}-screen`}>
                  <ProductMedia screenshot={screenshot} size="hero" caption />
                </div>
                {views.length > 1 ? (
                  <div
                    className="story-view-picker"
                    role="group"
                    aria-label={`Choose a ${slide.eyebrow} view`}
                  >
                    {views.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={item.id === view.id}
                        aria-controls={`feature-${chapter.id}-screen`}
                        onClick={() =>
                          setSelectedViews((current) => ({
                            ...current,
                            [chapter.id]: item.id,
                          }))
                        }
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </article>
        );
      })}
      <div className="feature-controls">
        <button
          type="button"
          disabled={selected === 0}
          onClick={() => select(selected - 1)}
          aria-label="Previous Awy feature"
        >
          Previous
        </button>
        <p role="status" aria-live="polite" aria-atomic="true">
          {chapters[selected].label.charAt(0) +
            chapters[selected].label.slice(1).toLowerCase()}{" "}
          · {selected + 1} of {chapters.length}
        </p>
        <button
          type="button"
          disabled={selected === chapters.length - 1}
          onClick={() => select(selected + 1)}
          aria-label="Next Awy feature"
        >
          Next
        </button>
      </div>
    </section>
  );
}
