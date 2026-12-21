import DeviceShowcase from "./DeviceShowcase";
import { brandStoryLine } from "../../data/awyContent";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="devices-heading">
      <div className="product-intro site-width">
        <h2 id="devices-heading">Here’s What Connection Looks Like.</h2>
        <p>A look at Awy in development, from your phone to your wrist.</p>
      </div>

      <DeviceShowcase />

      <section className="brand-story" aria-labelledby="brand-story-heading">
        <div className="site-width">
          <h2 id="brand-story-heading">{brandStoryLine}</h2>
          <p>
            Awy is built around Connections. See posts in the order they’re
            shared, and choose separately who can message you and who can access
            your personal spaces.
          </p>
        </div>
      </section>
    </section>
  );
}
