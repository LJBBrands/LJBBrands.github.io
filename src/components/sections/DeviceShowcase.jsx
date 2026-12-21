import DevicePicker from "../DevicePicker";
import FramedCapture from "../FramedCapture";
import ProductMedia from "../ProductMedia";
import { deviceChapters } from "../../data/awyWalkthrough";

function WalkthroughImage({ view, label = view.label }) {
  const { screenshot, shape } = view;

  return (
    <div className={`walkthrough-image walkthrough-image--${shape}`}>
      {shape === "air" ? (
        <>
          <a
            className="walkthrough-image__link"
            href={screenshot.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View iPhone Air ${label} at full size in a new tab`}
          >
            <ProductMedia screenshot={screenshot} size="hero" />
          </a>
          <p className="device-caption">
            {screenshot.label.includes("Sample Data")
              ? screenshot.label
              : label}
          </p>
        </>
      ) : (
        <FramedCapture
          screenshot={screenshot}
          caption={label}
          fullImageLabel={`View ${view.label} · ${label} at full size in a new tab`}
        />
      )}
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
        ({ id, name, headline, summary, featured, comparisons, more }) => (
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
