import DeviceShowcase from "./DeviceShowcase";
import SectionHeader from "../SectionHeader";
import { brandStoryLine } from "../../data/awyContent";

export default function Projects({ theme, device }) {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 pb-16 sm:pb-20"
    >
      <SectionHeader
        theme={theme}
        kicker="Explore Awy"
        title="Here’s What Connection Looks Like."
        description={
          device === "ipad"
            ? "The iPad Pro gallery is in preparation."
            : "Browse real app screens and the spaces we’re building for connection."
        }
      />

      <DeviceShowcase theme={theme} device={device} />
      <section className="brand-story" aria-labelledby="brand-story-heading">
        <h3 id="brand-story-heading">{brandStoryLine}</h3>
        <div className="product-principles">
          <div>
            <h4>Real Connections</h4>
            <p>Awy is built around the people you choose.</p>
          </div>
          <div>
            <h4>Chronological by Design</h4>
            <p>See posts in the order they were shared.</p>
          </div>
          <div>
            <h4>Your Consent. Your Choice.</h4>
            <p>Separate choices for messaging and personal spaces.</p>
          </div>
        </div>
      </section>
    </section>
  );
}
