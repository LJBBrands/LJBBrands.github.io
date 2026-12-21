const captureDates = {
  "home-cover": "2026-12-21",
  "home-inside": "2026-12-21",
  "spaces-cover": "2026-12-21",
  "spaces-inside": "2026-12-21",
  "challenges-cover": "2026-12-21",
  "challenges-inside": "2026-12-21",
  "events-cover": "2026-12-21",
  "lounges-cover": "2026-12-21",
  "lounges-inside": "2026-12-21",
  "events-inside": "2026-12-21",
  "studio-inside": "2026-12-21",
  "studio-colors-inside": "2026-12-21",
};

const capture = (name, screen, alt) => {
  const inside = screen === "inside";
  const widths = inside ? [640, 1280] : [440, 879];
  const date = captureDates[name] ?? "2026-12-15";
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
          "Browse Backdrop options in the Theme Gallery and see your draft beside them in Appearance Preview.",
        detail: "The inside-screen preview shows the Backdrop tab.",
        screens: {
          inside: capture(
            "studio-inside",
            "inside",
            "Awy Profile Studio on the iPhone Duo inside screen with the Backdrop tab selected, the Theme Gallery on the left, and Appearance Preview on the right",
          ),
        },
      },
      {
        id: "studio-colors",
        label: "Colors",
        title: "Profile Studio Colors",
        description:
          "Explore accent colors and see how they look on Profile shortcuts in Appearance Preview.",
        detail: "The preview shows the theme-linked accent selected.",
        screens: {
          inside: capture(
            "studio-colors-inside",
            "inside",
            "Awy Profile Studio on the iPhone Duo inside screen with the Colors tab selected, accent swatches on the left, and Appearance Preview on the right",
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
            "Awy Spaces on the iPhone Duo inside screen, with a wide Live on Awy panel and two columns of Lounges, Ripple, Challenges, and Events cards",
          ),
        },
      },
      {
        id: "lounges",
        label: "Lounges",
        title: "Find a Community. Make Yourself at Home.",
        description:
          "Browse Lounge categories and find the communities you’ve joined.",
        detail: "The cover view shows Gaming Lounge and Support Lounge.",
        screens: {
          cover: capture(
            "lounges-cover",
            "cover",
            "Awy Lounges on the iPhone Duo cover screen with a category selector, Your Lounges, and joined cards for Gaming Lounge and Support Lounge",
          ),
          inside: capture(
            "lounges-inside",
            "inside",
            "Awy Lounges on the unfolded iPhone Duo, with a full-width category filter and Your Lounges above the two-column Joined Lounges directory",
          ),
        },
      },
      {
        id: "challenges",
        label: "Challenges",
        title: "Challenges at Your Pace",
        description:
          "See your progress and browse challenges such as First Ripple.",
        detail: "The inside screen shows three Learn challenges at a glance.",
        compareScreens: true,
        screens: {
          cover: capture(
            "challenges-cover",
            "cover",
            "Awy Challenges on the iPhone Duo cover screen, with Your Progress, the Learn category, and the First Ripple challenge",
          ),
          inside: capture(
            "challenges-inside",
            "inside",
            "Awy Challenges on the unfolded iPhone Duo, with Your Progress above three Learn challenge cards: First Ripple, A Canvas Thought, and Find and Join a Lounge",
          ),
        },
      },
      {
        id: "events",
        label: "Events",
        title: "Explore Events by Area",
        description:
          "Browse upcoming events with an optional city or area filter.",
        detail: "The development preview shows the Events search layout.",
        screens: {
          cover: capture(
            "events-cover",
            "cover",
            "Awy Events on the iPhone Duo cover screen, with Explore by Area, an optional city or area filter, and an empty results view",
          ),
          inside: capture(
            "events-inside",
            "inside",
            "Awy Events on the unfolded iPhone Duo with a wide Explore by Area section, city or area filter, and empty results",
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
