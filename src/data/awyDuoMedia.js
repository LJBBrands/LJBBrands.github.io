const capture = (name, screen, alt) => {
  const inside = screen === "inside";
  const widths = inside ? [640, 1280] : [440, 879];
  const folder =
    name === "home-inside"
      ? "iphone-duo-clean-2026-12-27"
      : "iphone-duo-official-2026-12-26";
  const base = `${import.meta.env.BASE_URL}projects/awy/${folder}/${name}`;
  return {
    src: `${base}-${widths[1]}.webp`,
    srcSet: widths.map((width) => `${base}-${width}.webp ${width}w`).join(", "),
    sizes: inside
      ? "(max-width: 600px) 92vw, 565px"
      : "(max-width: 600px) 170px, 260px",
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
        id: "studio-profile",
        label: "Profile",
        description:
          "Shape your public identity and see it in Appearance Preview.",
        screens: {
          inside: capture(
            "studio-profile-inside",
            "inside",
            "Awy Profile Studio on the unfolded iPhone Duo with the Profile tab, rocket avatar controls and Profile Identity fields beside Appearance Preview",
          ),
        },
      },
      {
        id: "studio",
        label: "Backdrop",
        title: "Your Style. Side by Side.",
        description:
          "Browse Backdrop options and see them beside Appearance Preview.",
        detail: "The inside-screen preview shows the Backdrop tab.",
        screens: {
          inside: capture(
            "studio-inside",
            "inside",
            "Awy Profile Studio on the iPhone Duo inside screen with the Backdrop tab selected, Challenge Themes and Originals on the left, and the gold-and-peach Profile Appearance Preview on the right",
          ),
        },
      },
      {
        id: "studio-colors",
        label: "Colors",
        title: "Profile Studio Colors",
        description:
          "Explore accent colors and see how they look on Profile shortcuts in Appearance Preview.",
        detail: "The selected accent matches the Profile preview.",
        screens: {
          inside: capture(
            "studio-colors-inside",
            "inside",
            "Awy Profile Studio on the iPhone Duo inside screen with the Colors tab selected, Challenge Accents on the left, and the matching gold-and-peach Appearance Preview on the right",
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
            "Awy Spaces on the iPhone Duo cover screen with Search Spaces, Live on Awy and cards for Lounges, Ripple, Challenges and Events",
          ),
          inside: capture(
            "spaces-inside",
            "inside",
            "Awy Spaces on the iPhone Duo inside screen, with Live on Awy and Lounge shortcuts on the left, Search Spaces and directory cards on the right",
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
            "Awy Lounges on the iPhone Duo cover screen with Search Lounges, a category selector, and joined Gaming Lounge and Support Lounge cards",
          ),
          inside: capture(
            "lounges-inside",
            "inside",
            "Awy Lounges on the unfolded iPhone Duo with a Joined Lounges and Recent Connections sidebar, Search Lounges, and Featured by Awy cards",
          ),
        },
      },
      {
        id: "challenges",
        label: "Challenges",
        title: "Challenges at Your Pace",
        description: "See your progress and explore the Learn Awy lessons.",
        detail:
          "The inside screen shows the lesson list beside the selected lesson.",
        compareScreens: true,
        screens: {
          cover: capture(
            "challenges-cover",
            "cover",
            "Awy Challenges on the iPhone Duo cover screen with Search Challenges, Your Progress, the Learn category, and Change Your App Theme",
          ),
          inside: capture(
            "challenges-inside",
            "inside",
            "Awy Challenges on the unfolded iPhone Duo with Your Progress, a Learn Awy lesson list, and the selected Change Your App Theme lesson",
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
            "Awy Events on the unfolded iPhone Duo with Coming Up selected in the Filters sidebar, Search Events and an empty results view",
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
            "Awy Strings on the iPhone Duo cover screen with Search Strings, filters, and a pending messaging request for the iPhone Air Test development account",
          ),
          inside: capture(
            "strings-inside",
            "inside",
            "Awy Strings on the iPhone Duo inside screen with the Your Strings sidebar, Search Strings, and the same pending messaging request for the iPhone Air Test development account",
          ),
        },
      },
    ],
  },
];
