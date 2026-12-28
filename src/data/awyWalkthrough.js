import { duoFeatures } from "./awyDuoMedia";
import { ipadViews } from "./awyIpadMedia";
import { getSlideStoryImage } from "./awyProductMedia";
import { getProjectById } from "./projects";

const slides = getProjectById("awy").showcase.slides;
const airScreen = (id) =>
  getSlideStoryImage(slides.find((slide) => slide.id === id));

export const homeScreens = {
  phone: airScreen("home"),
  wide: duoFeatures.find((feature) => feature.id === "home").views[0].screens
    .inside,
};

export const productAreas = [
  {
    id: "spaces",
    name: "Spaces",
    title: "Find Your People.",
    description:
      "Start with shared interests. Spaces brings Lounges, writing in Ripple, Challenges, and Events together in one place.",
    shape: "phone",
    screenshot: airScreen("community"),
  },
  {
    id: "strings",
    name: "Strings",
    title: "Keep It Personal.",
    description:
      "Your one-to-one conversations, together in Strings. Search your conversations and choose who can message you through separate consent.",
    shape: "phone",
    screenshot: airScreen("private-connection"),
  },
  {
    id: "ripple",
    name: "Ripple",
    title: "Give Your Ideas Room.",
    description:
      "A title, space to write, and an optional link. The Ripple composer brings your words and media together.",
    shape: "phone",
    screenshot: slides
      .find((slide) => slide.id === "ripple")
      .storyViews.find((view) => view.id === "composer").image,
  },
  {
    id: "challenges",
    name: "Challenges",
    title: "Discover Awy at Your Pace.",
    description:
      "Learn Awy one step at a time. Browse lessons and see your progress at your own pace.",
    shape: "phone",
    screenshot: slides
      .find((slide) => slide.id === "community")
      .storyViews.find((view) => view.id === "challenges").image,
  },
  {
    id: "studio",
    name: "Profile Studio",
    title: "Make It Yours.",
    description:
      "Your identity, backdrop, and accent colors come together in Profile Studio. See your choices side by side in Appearance Preview.",
    shape: "wide",
    screenshot: ipadViews.find((view) => view.id === "colors").screenshot,
  },
];
