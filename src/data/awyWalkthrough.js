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

const duoSpaces = duoFeatures.find((feature) => feature.id === "spaces");
const duoFeaturedViews = ["challenges", "lounges", "events"].map((id) =>
  duoSpaces.views.find((view) => view.id === id),
);

function duoScreens(view, label) {
  return Object.entries(view.screens).map(([screen, screenshot]) => ({
    label,
    shape: screen === "inside" ? "landscape" : "portrait",
    screenshot,
  }));
}
const duoViews = duoFeatures.flatMap((feature) =>
  feature.views
    .filter((view) => !duoFeaturedViews.includes(view))
    .map((view) => {
      const label = view.id === "overview" ? feature.label : view.label;
      const screens = duoScreens(view, label);
      return screens.length === 1 ? screens[0] : { label, screens };
    }),
);

const airFeatured = ["Home", "Spaces"].map((label) =>
  airViews.find((view) => view.label === label),
);

export const deviceChapters = [
  {
    id: "iphone-air",
    name: "iPhone Air",
    headline: "Your Space. And room to explore.",
    summary:
      "Start at Home. Head to Spaces to discover Lounges, Ripple, Challenges, and Events.",
    featured: airFeatured.map((view) => ({ ...view, shape: "air" })),
    more: airViews
      .filter((view) => !airFeatured.includes(view))
      .map((view) => ({ ...view, shape: "air" })),
  },
  {
    id: "iphone-duo",
    name: "iPhone Duo",
    headline: "Open up to a wider view.",
    summary:
      "See how Challenges, Lounges, and Events adapt from the cover screen to the inside screen.",
    comparisons: duoFeaturedViews.map((view) => ({
      label: view.label,
      description: view.description,
      screens: duoScreens(view, view.label),
    })),
    more: duoViews,
  },
  {
    id: "ipad-pro",
    name: "iPad Pro",
    headline: "More of Home at a glance.",
    summary:
      "Your Profile and Notification Hub sit beside Bookmarks, Archive, and Canvas.",
    featured: [{ ...ipadViews[0], shape: "landscape" }],
    more: ipadViews.slice(1).map((view) => ({ ...view, shape: "landscape" })),
  },
  {
    id: "apple-watch",
    name: "Apple Watch",
    headline: "Awy at a glance.",
    summary:
      "Check Notifications and Pings or update your Presence from your wrist.",
    featured: watchViews.map((view) => ({ ...view, shape: "watch" })),
  },
];
