function capture(view, label, alt) {
  const base = `${import.meta.env.BASE_URL}projects/awy/ipad-pro-2026-12-21/${view}`;

  return {
    src: `${base}-1200.webp`,
    srcSet: `${base}-600.webp 600w, ${base}-1200.webp 1200w`,
    sizes: "(max-width: 767px) 84vw, 850px",
    width: 1200,
    height: 920,
    alt,
    label: `${label} · iPad Pro · Development Preview`,
  };
}

export const ipadViews = [
  {
    id: "home",
    label: "Your Space",
    description:
      "Your Profile and Notification Hub sit alongside Bookmarks, Archive, and Canvas.",
    screenshot: capture(
      "home",
      "Home — Your Space",
      "Awy Home on iPad Pro in landscape, with Profile shortcuts and Notification Hub on the left, Bookmarks, Archive and Canvas on the right, and Settings in the top-right corner",
    ),
  },
  {
    id: "spaces",
    label: "Spaces",
    description: "Live on Awy and the Spaces directory share one wide view.",
    screenshot: capture(
      "spaces",
      "Spaces",
      "Awy Spaces on iPad Pro in landscape, with a wide Live on Awy panel and two columns of Lounges, Ripple, Challenges and Events cards",
    ),
  },
  {
    id: "studio",
    label: "Profile Studio",
    description:
      "Adjust your Profile on the left and see how it looks in Appearance Preview on the right.",
    screenshot: capture(
      "studio",
      "Profile Studio",
      "Awy Profile Studio on iPad Pro in landscape, with Profile, Backdrop, and Colors tabs above Profile controls and the side-by-side Appearance Preview",
    ),
  },
  {
    id: "strings",
    label: "Strings",
    description:
      "Find your private conversations with search and filters, or start a New String.",
    screenshot: capture(
      "strings",
      "Strings",
      "Awy Strings on iPad Pro in landscape, with search and filters, an empty Recent list, and a New String button",
    ),
  },
];
