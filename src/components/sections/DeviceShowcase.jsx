import { useState } from "react";
import ProductStory from "./ProductStory";
import DuoShowcase from "./DuoShowcase";
import FramedCapture from "../FramedCapture";
import { ipadViews } from "../../data/awyIpadMedia";
import { watchViews } from "../../data/awyWatchMedia";

export default function DeviceShowcase({ theme, device }) {
  const [ipadView, setIpadView] = useState(ipadViews[0]);
  const [watchView, setWatchView] = useState(watchViews[0]);

  return (
    <div id="device-showcase" className="device-showcase">
      <div id="showcase-air" hidden={device !== "air"}>
        <ProductStory theme={theme} />
      </div>
      <div id="showcase-duo" hidden={device !== "duo"}>
        <DuoShowcase theme={theme} />
      </div>
      <section
        className="duo-story glass-panel"
        aria-label="Awy on iPad Pro"
        hidden={device !== "ipad"}
      >
        <div
          className="duo-feature-picker"
          role="group"
          aria-label="Choose an iPad Pro view"
        >
          {ipadViews.map((view) => (
            <button
              key={view.id}
              type="button"
              aria-pressed={view.id === ipadView.id}
              aria-controls="ipad-view"
              onClick={() => setIpadView(view)}
            >
              {view.label}
            </button>
          ))}
        </div>
        <div id="ipad-view" className="duo-story__content">
          <div className="duo-story__copy">
            <p className="story-kicker" style={{ color: theme.accent }}>
              Awy on iPad Pro
            </p>
            <h2>{ipadView.label} on iPad Pro</h2>
            <p className="story-chapter__description">{ipadView.description}</p>
          </div>
          <div className="duo-screen">
            <FramedCapture key={ipadView.id} screenshot={ipadView.screenshot} />
          </div>
        </div>
      </section>
      <section
        className="duo-story glass-panel"
        aria-label="Awy on Apple Watch"
        hidden={device !== "watch"}
      >
        <div
          className="duo-feature-picker"
          role="group"
          aria-label="Choose an Apple Watch view"
        >
          {watchViews.map((view) => (
            <button
              key={view.id}
              type="button"
              aria-pressed={view.id === watchView.id}
              aria-controls="watch-view"
              onClick={() => setWatchView(view)}
            >
              {view.label}
            </button>
          ))}
        </div>
        <div id="watch-view" className="duo-story__content">
          <div className="duo-story__copy">
            <h2>{watchView.label} on Apple Watch</h2>
            <p className="story-chapter__description">
              {watchView.description}
            </p>
          </div>
          <div className="watch-preview">
            <FramedCapture
              key={watchView.id}
              screenshot={watchView.screenshot}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
