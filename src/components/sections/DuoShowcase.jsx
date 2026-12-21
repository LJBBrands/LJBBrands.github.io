import { useState } from "react";
import { duoFeatures } from "../../data/awyDuoMedia";
import FramedCapture from "../FramedCapture";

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
    : featureId === "spaces" || !view.screens.inside
      ? "cover"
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
            aria-label={`Choose an iPhone Duo ${feature.label} view`}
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
        {!view.compareScreens && Object.keys(view.screens).length > 1 ? (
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
        {view.compareScreens ? (
          <div
            id="duo-screen"
            className="duo-screen-comparison"
            role="group"
            aria-label={`${view.label} screen comparison`}
          >
            <FramedCapture
              key={view.screens.cover.src}
              screenshot={view.screens.cover}
              fullImageLabel="View the cover screen at full resolution in a new tab"
            />
            <FramedCapture
              key={view.screens.inside.src}
              screenshot={view.screens.inside}
              fullImageLabel="View the inside screen at full resolution in a new tab"
            />
          </div>
        ) : (
          <div id="duo-screen" className={`duo-screen duo-screen--${screen}`}>
            <FramedCapture key={screenshot.src} screenshot={screenshot} />
          </div>
        )}
        <p
          className="duo-selection-status"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {feature.label}
          {view.id !== "overview" ? ` · ${view.label}` : ""} ·{" "}
          {view.compareScreens
            ? "Cover Screen and Inside Screen"
            : screen === "inside"
              ? "Inside Screen"
              : "Cover Screen"}
        </p>
      </div>
    </section>
  );
}
