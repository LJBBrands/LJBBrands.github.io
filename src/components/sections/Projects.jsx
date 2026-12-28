import ProductStory from "./ProductStory";
import { brandStoryLine } from "../../data/awyContent";

const principles = [
  {
    title: "Connections, not followers.",
    copy: "Awy is being built around people, without follower counts.",
  },
  {
    title: "In time order.",
    copy: "Content in the order it’s shared. More room to catch up at your pace.",
  },
  {
    title: "Your consent. Your choice.",
    copy: "Choose separately who can message you and who can access your personal spaces.",
  },
];

export default function Projects() {
  return (
    <>
      <ProductStory />
      <section className="brand-story" aria-labelledby="brand-story-heading">
        <div className="site-width">
          <h2 id="brand-story-heading">{brandStoryLine}</h2>
          <div className="product-principles">
            {principles.map(({ title, copy }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
