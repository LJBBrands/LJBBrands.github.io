import { attachSurfaceMedia } from "./awyProductMedia";
import { contactMailto } from "./contact";

const projectAsset = (projectId, fileName) =>
  `${import.meta.env.BASE_URL}projects/${projectId}/${fileName}`;

const airShot = (
  name,
  label,
  alt,
  group,
  directory = "iphone-air-official-2026-12-26",
) => {
  const base = projectAsset("awy", `${directory}/${name}`);
  const widths = name === "home" ? [210, 420, 560, 840] : [420, 560, 840];
  return {
    src: `${base}-840.webp`,
    srcSet: widths.map((width) => `${base}-${width}.webp ${width}w`).join(", "),
    sizes: "(max-width: 535px) 45vw, 225px",
    label: `${label} · iPhone Air development preview`,
    alt,
    group,
    width: 840,
    height: 1754,
    presentation: "device",
    preview: true,
  };
};

const spacesOverview = airShot(
  "spaces",
  "Spaces — Find Your Community",
  "Awy Spaces on iPhone Air with Live on Awy and cards for Lounges, Ripple, Challenges, and Events",
  "Community",
);

const homeOverview = airShot(
  "home",
  "Home — Your Space",
  "Awy Home (Your Space) on iPhone Air with Profile, Connections, Statistics, Profile Studio, Notification Hub, and New Canvas Post",
  "Home",
);

/*
  Public Awy development previews only. Preserve authentic empty states;
  do not add fabricated demo data or present unverified features as shipped.
*/

export const projects = [
  {
    id: "awy",
    name: "Awy",
    group: "app",
    category: "Technology / Social Platform",
    preview:
      "A social app in development for Connections, chronological content, conversations, and personal expression.",
    description:
      "Awy is being built around Connections, chronological content, private Strings, interest-based Lounges, and separate consent choices for messaging and personal spaces.",
    summary:
      "Explore Awy’s Home, Canvas, private Strings and shared-interest Lounges as the app takes shape.",
    status: null,
    highlights: [
      "Home",
      "Strings",
      "Lounges",
      "Live on Awy",
      "Profiles",
      "Canvas",
    ],
    visual: {
      type: "screenshots",
      brand: "awy",
      cardStyle: "app-icon",
      icon: projectAsset("awy", "awy-app-icon-v3.webp"),
      logoAlt: "Awy social app icon",
      eyebrow: "Awy",
      badge: "Social Platform",
    },
    showcase: {
      slides: [
        {
          id: "community",
          eyebrow: "Spaces",
          title: "Find Your Community in Spaces",
          description:
            "Start in Spaces to discover Lounges around shared interests.",
          points: ["Spaces", "Lounges", "Shared interests"],
          image: spacesOverview,
          storyViews: [
            { id: "overview", label: "Overview", image: spacesOverview },
            {
              id: "lounges",
              label: "Lounges",
              title: "Find a Community. Make Yourself at Home.",
              description:
                "Explore joined Lounges and featured communities around shared interests, with category and search controls close at hand.",
              detail: "Your communities and new discoveries, in one view.",
              image: airShot(
                "lounges",
                "Lounges — Find Your Community",
                "Awy Lounges on iPhone Air with Search and filters, joined Support Lounge and Local Hangout cards, and a Create Lounge button",
                "Community",
              ),
            },
            {
              id: "events",
              label: "Events",
              title: "Make a Plan. Choose Who’s Part of It.",
              description: "Explore upcoming Events by area.",
              detail:
                "Development preview of the Events overview with no events listed.",
              image: airShot(
                "events",
                "Events",
                "Awy Events on iPhone Air with Search Events, Coming Up selected in Explore by Area, and No Events in This View",
                "Community",
              ),
            },
            {
              id: "challenges",
              label: "Challenges",
              title: "Learn Awy, One Step at a Time.",
              description: "Browse the Learn challenges and see your progress.",
              detail:
                "Development preview showing Your Progress and the Learn category.",
              image: airShot(
                "challenges",
                "Challenges",
                "Awy Challenges on iPhone Air with Search Challenges, Your Progress, the Learn category and Change Your App Theme",
                "Community",
              ),
            },
          ],
        },
        {
          id: "home",
          eyebrow: "Home",
          title: "Your Space",
          description:
            "Your Space brings your Profile, Connections, Statistics and Profile Studio together above the Notification Hub. Canvas sits below, with room for personal expression.",
          points: ["Your Space", "Notification Hub", "Canvas"],
          image: homeOverview,
          storyViews: [
            { id: "overview", label: "Your Space", image: homeOverview },
            {
              id: "studio",
              label: "Profile Studio",
              title: "Your Space. Your Style.",
              description:
                "Profile Studio brings your public identity, avatar, backdrop and color choices together. Explore the controls that shape how your Profile looks.",
              detail:
                "Current interface preview. Saving and applying changes are still being validated.",
              image: airShot(
                "studio",
                "Profile Studio — Your Identity and Style",
                "Awy Profile Studio on iPhone Air with Profile, Backdrop and Colors tabs, a Robot avatar preset, and public Profile Identity fields for the iPhone Air Test account",
                "Home",
              ),
            },
            {
              id: "backdrop",
              label: "Backdrop",
              title: "Set the Mood for Your Space.",
              description:
                "Explore backdrops such as Galaxy Aurora, Nebula Violet and Orbit Blue in Profile Studio’s Theme Gallery.",
              detail:
                "Theme Gallery interface preview. Charity themes have separate access requirements.",
              image: airShot(
                "backdrop",
                "Profile Studio — Backdrop Gallery",
                "Awy Profile Studio Backdrop tab on iPhone Air with the Theme Gallery and previews including Theme-linked, Galaxy Aurora, Nebula Violet, Orbit Blue, Solar Flare Orange and Alien Green",
                "Home",
              ),
            },
            {
              id: "colors",
              label: "Colors",
              title: "Color Your Space.",
              description:
                "Explore accent colors for your Profile in the Colors tab.",
              detail: "Interface preview with the current accent retained.",
              image: airShot(
                "colors",
                "Profile Studio — Colors",
                "Awy Profile Studio Colors tab on iPhone Air with the Accent palette and Constellation Prism selected",
                "Home",
              ),
            },
          ],
        },
        {
          id: "private-connection",
          eyebrow: "Strings",
          title: "A Place for Personal Conversations",
          description:
            "Strings bring Awy’s one-to-one conversations together in a dedicated space.",
          points: [
            "Private conversations",
            "Recent Strings",
            "A personal space",
          ],
          image: airShot(
            "strings",
            "Strings — Recent Conversations",
            "Awy Strings on iPhone Air with Search Strings, the All filter, a Private String for the K B development account, and a New String button; no message body shown",
            "Private Connection",
          ),
        },
        {
          id: "canvas",
          eyebrow: "Canvas",
          title: "Room to Express Yourself",
          description:
            "Canvas gives personal expression its own area within Home, beneath the Notification Hub.",
          points: ["Your Canvas", "Personal expression", "A space of your own"],
          image: homeOverview,
        },
        {
          id: "ripple",
          eyebrow: "Ripple",
          title: "A Place for Your Ideas",
          description:
            "Ripple is being built for original writing and sharing links to stories that matter to you.",
          points: ["Original writing", "Shared links", "Your ideas"],
          image: airShot(
            "ripple",
            "Ripple — Latest",
            "Awy Ripple on iPhone Air with Search Ripple, Ripples and Discovery tabs, the Latest filter, No Ripples Yet and a Write a Ripple button",
            "Expression",
          ),
          storyViews: [
            {
              id: "overview",
              label: "Ripple",
              image: airShot(
                "ripple",
                "Ripple — Latest",
                "Awy Ripple on iPhone Air with Search Ripple, Ripples and Discovery tabs, the Latest filter and No Ripples Yet",
                "Expression",
              ),
            },
            {
              id: "composer",
              label: "Write a Ripple",
              image: airShot(
                "ripple-composer",
                "Ripple — Writing Interface Preview",
                "Awy Write a Ripple composer on iPhone Air with empty Title and Body fields, media controls and an optional External Link field; interface preview only",
                "Expression",
              ),
            },
          ],
        },
      ].map((slide) => attachSurfaceMedia(slide)),
    },
    primaryAction: {
      label: "Email About Awy",
      href: contactMailto({ subject: "Awy%20Inquiry" }),
    },
    accent: "#B8A7FF",
  },
];

export function getAwyShowcaseSlides(project) {
  return project?.showcase?.slides ?? [];
}

export function getProjectById(id) {
  return projects.find((project) => project.id === id) ?? null;
}

/** Projects shown in the public Projects grid. */
export function getListedProjects() {
  return projects.filter((project) => project.listed !== false);
}

export function getAppProjects() {
  return getListedProjects().filter((project) => project.group === "app");
}

export const navItems = [
  { label: "Explore Awy", href: "#projects" },
  { label: "Questions", href: "#questions" },
  { label: "Register Interest", href: "#get-involved" },
];
