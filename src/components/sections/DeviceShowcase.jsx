import DevicePicker from "../DevicePicker";
import FramedCapture from "../FramedCapture";
import ProductMedia from "../ProductMedia";
import { deviceChapters } from "../../data/awyWalkthrough";

function WalkthroughImage({ view }) {
  const { label, screenshot, shape } = view;
  return (
    <div className={`walkthrough-image walkthrough-image--${shape}`}>
      {shape === "air" ? (
        <>
          <ProductMedia screenshot={screenshot} size="hero" caption />
          <a
            className="framed-capture__full"
            href={screenshot.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View iPhone Air ${label} at full size in a new tab`}
          >
            View Full Image <span aria-hidden="true">↗</span>
          </a>
        </>
      ) : (
        <FramedCapture
          screenshot={screenshot}
          fullImageLabel={`View ${label}: ${screenshot.label} at full size in a new tab`}
        />
      )}
    </div>
  );
}

export default function DeviceShowcase() {
  return (
    <div className="device-walkthrough">
      <DevicePicker />
      {deviceChapters.map(({ id, name, summary, featured, more }) => (
        <section
          className="device-chapter"
          id={id}
          key={id}
          aria-labelledby={`${id}-heading`}
        >
          <div className="device-chapter__intro">
            <h3 id={`${id}-heading`}>{name}</h3>
            <p>{summary}</p>
          </div>
          <div
            className={`device-chapter__stage device-chapter__stage--${id}`}
            role="group"
            aria-label={
              id === "iphone-duo"
                ? "Challenges screen comparison"
                : `${name} featured screen`
            }
          >
            {featured.map((view) => (
              <WalkthroughImage key={view.screenshot.src} view={view} />
            ))}
          </div>
          <details className="device-chapter__more">
            <summary aria-label={`More ${name} screens`}>More screens</summary>
            <div className="device-chapter__gallery">
              {more.map((view) =>
                view.screens ? (
                  <section
                    key={view.label}
                    className="device-chapter__pair"
                    aria-label={`${view.label} screen comparison`}
                  >
                    <h4>{view.label}</h4>
                    <div className="device-chapter__stage device-chapter__stage--iphone-duo">
                      {view.screens.map((screen) => (
                        <WalkthroughImage
                          key={screen.screenshot.src}
                          view={screen}
                        />
                      ))}
                    </div>
                  </section>
                ) : (
                  <WalkthroughImage key={view.screenshot.src} view={view} />
                ),
              )}
            </div>
          </details>
        </section>
      ))}
    </div>
  );
}
