import FramedCapture from "../FramedCapture";
import { productAreas } from "../../data/awyWalkthrough";

const imageSizes = {
  phone: "(max-width: 359px) calc(100vw - 32px), 300px",
  wide: "(max-width: 767px) 92vw, 980px",
};

export default function ProductStory() {
  return (
    <section
      id="projects"
      className="product-story site-width"
      aria-labelledby="product-story-heading"
    >
      <h2 id="product-story-heading" className="sr-only">
        Explore Awy
      </h2>
      <div className="product-areas">
        {productAreas.map(
          ({ id, name, title, description, shape, screenshot }) => (
            <article
              key={id}
              id={id}
              className={`product-area product-area--${shape}`}
              aria-labelledby={`${id}-heading`}
            >
              <div className="product-area__copy">
                <h3 id={`${id}-heading`}>{title}</h3>
                <p className="product-area__description">{description}</p>
              </div>
              <div className="product-area__visual">
                <FramedCapture
                  screenshot={{ ...screenshot, sizes: imageSizes[shape] }}
                  fullImageLabel={`View ${name} preview at full size in a new tab`}
                />
              </div>
            </article>
          ),
        )}
      </div>
      <p className="product-story__note">
        Actual app screens · Development previews
      </p>
    </section>
  );
}
