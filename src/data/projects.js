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
          image: airShot(
            "spaces",
            "Spaces — Find Your Community",
            "Awy Spaces on iPhone Air with Live on Awy, Lounges and Ripple cards; Challenges and Events labeled Design Preview · Sample Data",
            "Community",
            "iphone-air-2026-12-09",
          ),
        },
        {
          id: "home",
          eyebrow: "Home",
          title: "Your Space",
          description:
            "Your Space brings your Profile, Connections, Statistics and Profile Studio together above the Notification Hub. Canvas sits below, with room for personal expression.",
          points: ["Your Space", "Notification Hub", "Canvas"],
          image: airShot(
            "home",
            "Home — Your Space",
            "Awy Home (Your Space) on iPhone Air with your Profile, Connections, Statistics, Profile Studio, Notification Hub and the Express Yourself composer",
            "Home",
            "iphone-air-2026-12-09",
          ),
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
