const refreshedCaptures = [
  "home-inside",
  "spaces-cover",
  "lounges-cover",
  "studio-inside",
];

const capture = (name, screen, alt) => {
  const inside = screen === "inside";
  const widths = inside ? [640, 1280] : [440, 879];
  const date = refreshedCaptures.includes(name) ? "2026-12-18" : "2026-12-15";
  const base = `${import.meta.env.BASE_URL}projects/awy/iphone-duo-official-${date}/${name}`;
  return {
    src: `${base}-${widths[1]}.webp`,
    srcSet: widths.map((width) => `${base}-${width}.webp ${width}w`).join(", "),
    sizes: inside
      ? "(max-width: 767px) 84vw, 850px"
      : "(max-width: 767px) 72vw, 350px",
    width: inside ? 1280 : 879,
    height: inside ? 930 : 1226,
    alt: `${alt}; shown in the official Night Sky iPhone Duo product frame`,
    label: `iPhone Duo · ${inside ? "Inside Screen" : "Cover Screen"} · Development Preview`,
  };
};

export const duoFeatures = [
  {
    id: "home",
    label: "Home",
    title: "More Room for Your Space.",
    description:
      "On the inside screen, your Profile and Notification Hub sit beside Canvas. See your identity and personal expression together.",
    detail: "Current Home layout preview. Canvas is shown with no posts.",
    views: [
      {
        id: "overview",
        label: "Your Space",
        screens: {
          cover: capture(
            "home-cover",
            "cover",
            "Awy Home on the iPhone Duo cover screen, with Your Space, Profile, Connections, Statistics and Profile Studio",
          ),
          inside: capture(
            "home-inside",
            "inside",
            "Awy Home on the iPhone Duo inside screen, with Profile and Notification Hub on the left and Bookmarks, Archive and the empty Your Canvas area on the right",
          ),
        },
      },
      {
        id: "studio",
        label: "Profile Studio",
        title: "Your Style. Side by Side.",
        description:
          "Profile Studio places identity and appearance controls beside an Appearance Preview on the inside screen.",
        detail:
          "Interface preview. Saving changes and theme access are not demonstrated.",
        screens: {
          inside: capture(
            "studio-inside",
            "inside",
            "Awy Profile Studio on the iPhone Duo inside screen, with Profile, Backdrop and Colors tabs, identity controls on the left and an Appearance Preview on the right",
          ),
        },
      },
    ],
  },
  {
    id: "spaces",
    label: "Spaces",
    title: "Find Your Community in Spaces",
    description:
      "Explore Spaces on both Duo screens, with Live on Awy and quick access to Lounges, Ripple, Challenges and Events.",
    detail: "Activity shown reflects the development environment.",
    views: [
      {
        id: "overview",
        label: "Spaces",
        screens: {
          cover: capture(
            "spaces-cover",
            "cover",
            "Awy Spaces on the iPhone Duo cover screen with Live on Awy and cards for Lounges, Ripple, Challenges and Events",
          ),
          inside: capture(
            "spaces-inside",
            "inside",
            "Awy Spaces on the iPhone Duo inside screen, with a wide Live on Awy panel above Lounges and Ripple cards; Active Lounges unavailable and Events and Challenges marked Preview Available",
          ),
        },
      },
      {
        id: "lounges",
        label: "Lounges",
        title: "Find a Community. Make Yourself at Home.",
        description:
          "Browse Lounge categories and find the communities you’ve joined.",
        detail: "The cover view shows Support Lounge and Local Hangout.",
        screens: {
          cover: capture(
            "lounges-cover",
            "cover",
            "Awy Lounges on the iPhone Duo cover screen with a category selector, Your Lounges, and the joined Support Lounge and Local Hangout",
          ),
        },
      },
    ],
  },
  {
    id: "strings",
    label: "Strings",
    title: "Your Conversations. Two Views.",
    description:
      "Compare the current Strings conversation list on the cover screen and the wider inside screen.",
    detail: "Conversation list preview using a development account.",
    views: [
      {
        id: "overview",
        label: "Strings",
        screens: {
          cover: capture(
            "strings-cover",
            "cover",
            "Awy Strings on the iPhone Duo cover screen, showing one recent conversation with the iPhone Air Test development account and a New String control",
          ),
          inside: capture(
            "strings-inside",
            "inside",
            "Awy Strings on the iPhone Duo inside screen, showing the same recent conversation with the iPhone Air Test development account in a wider list layout",
          ),
        },
      },
    ],
  },
];
