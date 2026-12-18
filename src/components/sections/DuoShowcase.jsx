import { useState } from "react";
import { duoFeatures } from "../../data/awyDuoMedia";

export function DuoCapture({
  screenshot,
  priority = false,
  showFullImage = true,
}) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="duo-capture">
      <div className="duo-capture__stage">
        {failed ? (
          <p role="status">
            This preview couldn’t load. Choose another view or refresh the page.
          </p>
        ) : (
          <img
            src={screenshot.src}
            srcSet={screenshot.srcSet}
            sizes={screenshot.sizes}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <figcaption className="device-caption">{screenshot.label}</figcaption>
      {showFullImage && !failed ? (
        <a
          className="duo-capture__full"
          href={screenshot.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View the current iPhone Duo preview at full resolution in a new tab"
        >
          View Full Image <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </figure>
  );
}

export default function DuoShowcase({ theme }) {
  const [featureId, setFeatureId] = useState("home");
  const [selectedViews, setSelectedViews] = useState({});
  const [selectedScreens, setSelectedScreens] = useState({});
  const feature = duoFeatures.find((item) => item.id === featureId);
  const view =
    feature.views.find((item) => item.id === selectedViews[featureId]) ??
    feature.views[0];
  const screenKey = `${featureId}-${view.id}`;
  const screen = view.screens[selectedScreens[screenKey]]
    ? selectedScreens[screenKey]
    : "inside";
  const screenshot = view.screens[screen];

  return (
    <section className="duo-story glass-panel" aria-label="Awy on iPhone Duo">
      <div
        className="duo-feature-picker"
        role="group"
        aria-label="Choose an iPhone Duo feature"
      >
        {duoFeatures.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === featureId}
            aria-controls="duo-feature-panel"
            onClick={() => setFeatureId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div id="duo-feature-panel" className="duo-story__content">
        <div className="duo-story__copy">
          <p className="story-kicker" style={{ color: theme.accent }}>
            Awy on iPhone Duo
          </p>
          <h2>{view.title ?? feature.title}</h2>
          <p className="story-chapter__description">
            {view.description ?? feature.description}
          </p>
          <p className="story-chapter__detail">
            {view.detail ?? feature.detail}
          </p>
          <p className="feature-preview-note">
            App in development · UI preview
          </p>
        </div>
        {feature.views.length > 1 ? (
          <div
            className="duo-view-picker"
            role="group"
            aria-label="Choose an iPhone Duo Home view"
          >
            {feature.views.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === view.id}
                aria-controls="duo-feature-panel"
                onClick={() =>
                  setSelectedViews((current) => ({
                    ...current,
                    [featureId]: item.id,
                  }))
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : null}
        {Object.keys(view.screens).length > 1 ? (
          <div
            className="duo-screen-picker"
            role="group"
            aria-label="Choose an iPhone Duo screen"
          >
            {[
              ["cover", "Cover Screen"],
              ["inside", "Inside Screen"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={screen === id}
                aria-controls="duo-screen"
                onClick={() =>
                  setSelectedScreens((current) => ({
                    ...current,
                    [screenKey]: id,
                  }))
                }
              >
                {label}
              </button>
            ))}
          </div>
        ) : null}
        <div id="duo-screen" className={`duo-screen duo-screen--${screen}`}>
          <DuoCapture key={screenshot.src} screenshot={screenshot} />
        </div>
        <p
          className="duo-selection-status"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {feature.label}
          {view.id !== "overview" ? ` · ${view.label}` : ""} ·{" "}
          {screen === "inside" ? "Inside Screen" : "Cover Screen"}
        </p>
      </div>
    </section>
  );
}
