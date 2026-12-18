function capture(view, label, alt) {
  const base = `${import.meta.env.BASE_URL}projects/awy/ipad-pro-2026-12-18/${view}`;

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
];
