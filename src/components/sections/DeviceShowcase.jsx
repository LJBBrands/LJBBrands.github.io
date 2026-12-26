import DevicePicker from "../DevicePicker";
import FramedCapture from "../FramedCapture";
import { deviceChapters } from "../../data/awyWalkthrough";

function WalkthroughImage({ view, label = view.label }) {
  const { screenshot, shape } = view;

  const caption = screenshot.label.includes("Sample Data")
    ? screenshot.label
    : label;
  const imageDescription =
    shape === "air" ? `iPhone Air ${label}` : `${view.label} · ${label}`;

  return (
    <div className={`walkthrough-image walkthrough-image--${shape}`}>
      <FramedCapture
        screenshot={screenshot}
        caption={caption}
        fullImageLabel={`View ${imageDescription} at full size in a new tab`}
      />
    </div>
  );
}

function ScreenComparison({ view, featured = false }) {
  return (
    <section
      className={`device-chapter__pair${featured ? " device-chapter__pair--featured" : ""}`}
      aria-label={`${view.label} screen comparison`}
    >
      <div className="device-chapter__pair-copy">
        <h4>{view.label}</h4>
        {featured && <p>{view.description}</p>}
      </div>
      <div className="device-chapter__stage device-chapter__stage--duo">
        {view.screens.map((screen) => (
          <WalkthroughImage
            key={screen.screenshot.src}
            view={screen}
            label={
              screen.shape === "landscape" ? "Inside Screen" : "Cover Screen"
            }
          />
        ))}
      </div>
    </section>
  );
}

export default function DeviceShowcase() {
  return (
    <div className="device-walkthrough">
      <DevicePicker />
      {deviceChapters.map(
        ({
          id,
          name,
          headline,
          summary,
          featured,
          comparisons,
          studio,
          more,
        }) => (
          <section
            className={`device-chapter device-chapter--${id}`}
            id={id}
            key={id}
            aria-labelledby={`${id}-heading`}
          >
            <div className="site-width">
              <div className="device-chapter__intro">
                <h3 id={`${id}-heading`} className="product-kicker">
                  {name}
                </h3>
                <p className="device-chapter__headline">{headline}</p>
                <p className="device-chapter__summary">{summary}</p>
              </div>
              {featured && (
                <div
                  className={`device-chapter__stage device-chapter__stage--${id}`}
                >
                  {featured.map((view) => (
                    <WalkthroughImage key={view.screenshot.src} view={view} />
                  ))}
                </div>
              )}
              {comparisons?.map((view) => (
                <ScreenComparison key={view.label} view={view} featured />
              ))}
              {studio && (
                <section
                  className="device-chapter__studio"
                  aria-labelledby="duo-studio-heading"
                >
                  <div className="device-chapter__studio-intro">
                    <h4 id="duo-studio-heading">Profile Studio</h4>
                    <p>
                      Explore your identity, backdrop, and colors in Appearance
                      Preview.
                    </p>
                  </div>
                  {studio.map((view) => (
                    <WalkthroughImage key={view.screenshot.src} view={view} />
                  ))}
                </section>
              )}
              {more?.length > 0 && (
                <details className="device-chapter__more">
                  <summary aria-label={`More ${name} screens`}>
                    More screens
                  </summary>
                  <div className="device-chapter__gallery">
                    {more.map((view) =>
                      view.screens ? (
                        <ScreenComparison key={view.label} view={view} />
                      ) : (
                        <WalkthroughImage
                          key={view.screenshot.src}
                          view={view}
                        />
                      ),
                    )}
                  </div>
                </details>
              )}
            </div>
          </section>
        ),
      )}
    </div>
  );
}
