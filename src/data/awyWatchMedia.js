function watchView(id, label, description, alt) {
  return {
    id,
    label,
    description,
    screenshot: {
      src: `${import.meta.env.BASE_URL}projects/awy/apple-watch-ultra-4-2026-12-21/${id}-620.webp`,
      srcSet: [310, 620]
        .map(
          (width) =>
            `${import.meta.env.BASE_URL}projects/awy/apple-watch-ultra-4-2026-12-21/${id}-${width}.webp ${width}w`,
        )
        .join(", "),
      sizes: "(max-width: 767px) 190px, 225px",
      width: 620,
      height: 940,
      alt,
      label: `${label} · Apple Watch Ultra 4 · Development Preview`,
    },
  };
}

export const watchViews = [
  watchView(
    "home",
    "Home",
    "Open Notifications, Pings, Presence, and your Awy QR code from Watch Home.",
    "Awy Home on Apple Watch with shortcuts for Notifications, Pings, Presence, and the Awy QR code",
  ),
  watchView(
    "presence",
    "Presence",
    "Choose how you appear from the Online Status screen.",
    "Awy Online Status on Apple Watch with Online selected and Away visible below",
  ),
  watchView(
    "notifications",
    "Notifications",
    "Browse categories such as All Activity, Connection Requests, and System Pings.",
    "Awy Notifications on Apple Watch showing All Activity, Connection Requests, and part of the System Pings category",
  ),
  watchView(
    "pings",
    "Pings",
    "Check for recent Pings from your Connections.",
    "Awy Recent Pings on Apple Watch with an empty activity state and a Check again button",
  ),
];
