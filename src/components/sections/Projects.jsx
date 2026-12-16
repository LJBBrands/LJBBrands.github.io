import DeviceShowcase from "./DeviceShowcase";
import SectionHeader from "../SectionHeader";

export default function Projects({ theme }) {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 pb-16 sm:pb-20"
    >
      <SectionHeader
        theme={theme}
        kicker="Explore Awy"
        title="Here’s What Connection Looks Like."
        description="Browse real app screens and the spaces we’re building for connection."
      />

      <DeviceShowcase theme={theme} />
      <div className="product-principles" aria-label="The Awy direction">
        <div>
          <h3>Real Connections</h3>
          <p>A social experience built around the people you choose.</p>
        </div>
        <div>
          <h3>Chronological by Design</h3>
          <p>Content in time order, with a calmer rhythm.</p>
        </div>
        <div>
          <h3>Your Consent. Your Choice.</h3>
          <p>Separate choices for messaging and personal spaces.</p>
        </div>
      </div>
    </section>
  );
}
