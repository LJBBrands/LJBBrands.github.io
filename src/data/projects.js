import { attachSurfaceMedia } from "./awyProductMedia";
import { contactMailto } from "./contact";

const projectAsset = (projectId, fileName) =>
  `${import.meta.env.BASE_URL}projects/${projectId}/${fileName}`;

const airShot = (
  name,
  label,
  alt,
  group,
  captureDirectory = "iphone-air-2026-12-09",
) => ({
  src: projectAsset("awy", `${captureDirectory}/${name}-840.webp`),
  srcSet: [420, 840]
    .map(
      (width) =>
        `${projectAsset("awy", `${captureDirectory}/${name}-${width}.webp`)} ${width}w`,
    )
    .join(", "),
  sizes: "(max-width: 405px) 74vw, 310px",
  label: `${label} · iPhone Air development preview`,
  alt,
  group,
  width: 840,
  height: 1824,
  preview: true,
});

const spacesOverview = airShot(
  "spaces",
  "Spaces — Find Your Community",
  "Awy Spaces on iPhone Air with Live on Awy and cards for Lounges, Ripple, Challenges, and Events",
  "Community",
  "iphone-air-2026-12-18",
);

const homeOverview = airShot(
  "home",
  "Home — Your Space",
  "Awy Home (Your Space) on iPhone Air with Profile, Connections, Statistics, Profile Studio, Notification Hub, and New Canvas Post",
  "Home",
  "iphone-air-2026-12-18",
);

/*
  Public Awy set only. Continue excluding Membership, Moderator Tools,
  unfinished billing, incomplete workflows, admin-heavy menus, and
  empty/unfinished states from the public site.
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
                "Awy Lounges on iPhone Air with Search, category and Create controls, joined Support Lounge and Local Hangout cards, and Featured by Awy",
                "Community",
                "iphone-air-2026-12-10",
              ),
            },
            {
              id: "events",
              label: "Events",
              title: "Find Your People. Discover Your Corner.",
              description:
                "A look at Awy’s Events design, with places to explore, upcoming gatherings and a local area selector.",
              detail:
                "Design Preview · Sample Data. Places, people and events shown are fictional.",
              image: airShot(
                "events",
                "Events — Design Preview · Sample Data",
                "Awy Events on iPhone Air, labeled Design Preview · Sample Data, with fictional Harbor Quarter places, Juniper Studio, The Lantern Room and a photo-walk event",
                "Community",
                "iphone-air-2026-12-10",
              ),
            },
            {
              id: "challenges",
              label: "Challenges",
              title: "Little Discoveries. More You.",
              description:
                "A look at Awy’s Challenges design, with a personal journey and prompts for creating, connecting, learning and unplugging.",
              detail:
                "Design Preview · Sample Data. Progress and participation shown are fictional.",
              image: airShot(
                "challenges",
                "Challenges — Design Preview · Sample Data",
                "Awy Challenges on iPhone Air, labeled Design Preview · Sample Data, showing My Journey sample progress and Create, Connect, Learn and Unplug categories",
                "Community",
                "iphone-air-2026-12-10",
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
                "iphone-air-2026-12-10",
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
                "Awy Profile Studio Backdrop tab on iPhone Air with rectangular theme previews including Galaxy Aurora, Nebula Violet and Orbit Blue; ordinary themes and customization labeled free, with no purchase or theme save demonstrated",
                "Home",
                "iphone-air-2026-12-10",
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
            "Awy Strings on iPhone Air with a pending messaging request, search and filter controls, and New String button",
            "Private Connection",
            "iphone-air-2026-12-09",
          ),
        },
        {
          id: "canvas",
          eyebrow: "Canvas",
          title: "Room to Express Yourself",
          description:
            "Canvas gives personal expression its own area within Home, beneath the Notification Hub.",
          points: ["Your Canvas", "Personal expression", "A space of your own"],
          image: airShot(
            "canvas",
            "Canvas — Your Expression Space",
            "Awy Home and Canvas on iPhone Air with the Express Yourself composer, media controls and an existing post; historical reactions labeled read-only",
            "Canvas",
            "iphone-air-2026-12-09",
          ),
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
            "Ripple — Writing Interface Preview",
            "Awy Write a Ripple composer on iPhone Air with empty Title and Body fields, a 500-word limit, media controls and an optional External link field; interface preview only",
            "Expression",
            "iphone-air-2026-12-10",
          ),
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
