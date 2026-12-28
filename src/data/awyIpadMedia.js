function capture(view, label, alt) {
  const base = `${import.meta.env.BASE_URL}projects/awy/ipad-pro-2026-12-26/${view}`;

  const widths = view === "colors" ? [600, 1200, 2000] : [600, 1200];

  return {
    src: `${base}-1200.webp`,
    srcSet: widths.map((width) => `${base}-${width}.webp ${width}w`).join(", "),
    sizes: "(max-width: 900px) 92vw, 820px",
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
      "Awy Spaces on iPad Pro in landscape with Live on Awy and Lounge shortcuts on the left, Search Spaces and Lounges, Ripple, Challenges and Events cards on the right",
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
      "Awy Strings on iPad Pro in landscape with the Your Strings filter sidebar, Search Strings, a Private String for the iPhone Air Test development account and a New String button; no message body shown",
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
      "Awy Profile Studio on iPad Pro in landscape with the Profile tab, rocket avatar and identity controls beside the Opal Estuary Appearance Preview",
    ),
  },
  {
    id: "backdrop",
    label: "Backdrop",
    description: "Browse the Backdrop gallery beside Appearance Preview.",
    screenshot: capture(
      "backdrop",
      "Profile Studio — Backdrop",
      "Awy Profile Studio Backdrop tab on iPad Pro with Challenge Themes and Originals beside Appearance Preview, with Opal Estuary selected",
    ),
  },
  {
    id: "colors",
    label: "Colors",
    description: "Explore accent colors beside the matching Profile preview.",
    screenshot: capture(
      "colors",
      "Profile Studio — Colors",
      "Awy Profile Studio Colors tab on iPad Pro with Opal Estuary selected, the Challenge Accents palette and matching Appearance Preview",
    ),
  },
];
