import { duoFeatures } from "./awyDuoMedia";
import { ipadViews } from "./awyIpadMedia";
import { getSlideStoryImage } from "./awyProductMedia";
import { watchViews } from "./awyWatchMedia";
import { getProjectById } from "./projects";

const slides = getProjectById("awy").showcase.slides;
const airViews = ["home", "community", "private-connection", "canvas", "ripple"]
  .map((id) => slides.find((slide) => slide.id === id))
  .flatMap((slide) =>
    slide.storyViews
      ? slide.storyViews.map((view) => ({
          label: view.id === "overview" ? slide.eyebrow : view.label,
          screenshot: view.image,
        }))
      : [{ label: slide.eyebrow, screenshot: getSlideStoryImage(slide) }],
  );

const duoChallenge = duoFeatures
  .find((feature) => feature.id === "spaces")
  .views.find((view) => view.id === "challenges");

function duoScreens(view, label) {
  return Object.entries(view.screens).map(([screen, screenshot]) => ({
    label,
    shape: screen === "inside" ? "landscape" : "portrait",
    screenshot,
  }));
}
const duoViews = duoFeatures.flatMap((feature) =>
  feature.views
    .filter((view) => view !== duoChallenge)
    .map((view) => {
      const label = view.id === "overview" ? feature.label : view.label;
      const screens = duoScreens(view, label);
      return screens.length === 1 ? screens[0] : { label, screens };
    }),
);

export const deviceChapters = [
  {
    id: "iphone-air",
    name: "iPhone Air",
    summary:
      "Find a Lounge, catch up on conversations, or share something of your own.",
    featured: [
      { ...airViews.find((view) => view.label === "Spaces"), shape: "air" },
    ],
    more: airViews
      .filter((view) => view.label !== "Spaces")
      .map((view) => ({ ...view, shape: "air" })),
  },
  {
    id: "iphone-duo",
    name: "iPhone Duo",
    summary:
      "Open your Duo to see more of Challenges at once, with three Learn cards side by side.",
    featured: duoScreens(duoChallenge, "Challenges"),
    more: duoViews,
  },
  {
    id: "ipad-pro",
    name: "iPad Pro",
    summary:
      "Keep Your Space, Notification Hub, and Canvas in view on the larger screen.",
    featured: [{ ...ipadViews[0], shape: "landscape" }],
    more: ipadViews.slice(1).map((view) => ({ ...view, shape: "landscape" })),
  },
  {
    id: "apple-watch",
    name: "Apple Watch",
    summary:
      "Check notifications and Pings, or change how you appear, right from your wrist.",
    featured: [{ ...watchViews[0], shape: "watch" }],
    more: watchViews.slice(1).map((view) => ({ ...view, shape: "watch" })),
  },
];
