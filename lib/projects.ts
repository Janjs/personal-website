import type { StaticImageData } from "next/image";

import cinema3dSeatSelectionScreenshot from "@/public/project-screenshots/cinema-3d-seat-selection.jpeg";
import bicialertaScreenshot from "@/public/project-screenshots/bicialerta.jpeg";
import chordwiseScreenshot from "@/public/project-screenshots/chordwise.png";
import heighlinerScreenshot from "@/public/project-screenshots/heighliner.png";
import highlightsAiScreenshot from "@/public/project-screenshots/highlights-ai.jpeg";
import musicAsCodeScreenshot from "@/public/project-screenshots/music-as-code.png";
import scandropMcpScreenshot from "@/public/project-screenshots/scandrop-mcp.png";
import stroopScreenshot from "@/public/project-screenshots/stroop.png";
import sunnySpotsScreenshot from "@/public/project-screenshots/sunny-spots.jpeg";
import tinyUtrechtScreenshot from "@/public/project-screenshots/tiny-utrecht.jpeg";
import todaysHarvestScreenshot from "@/public/project-screenshots/todays-harvest.png";

export type ProjectKind = "web" | "mobile" | "mcp" | "skill";

export type Project = {
  name: string;
  tag: string;
  liveUrl: string | null;
  iconSrc?: string | StaticImageData;
  darkIconSrc?: string | StaticImageData;
  iconText?: string;
  darkIconText?: string;
  github: string;
  kind: ProjectKind;
  iconWrapperClass?: string;
  /** Show a live GitHub star count for this repo. */
  showStars?: boolean;
  /** Filled at render time by `withGithubStars`. */
  stars?: number;
  screenshotSrc?: string | StaticImageData;
  description: string;
  chips: string[];
  techStack: string[];
};

export function projectHref(project: Project) {
  return project.liveUrl ?? `https://github.com/Janjs/${project.github}`;
}

async function fetchGithubStars(repo: string): Promise<number | undefined> {
  try {
    const res = await fetch(`https://api.github.com/repos/Janjs/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 60 * 60 * 24 * 7 },
    });
    if (!res.ok) return undefined;
    const data: { stargazers_count?: unknown } = await res.json();
    return typeof data.stargazers_count === "number" ? data.stargazers_count : undefined;
  } catch {
    return undefined;
  }
}

export async function withGithubStars(projects: Project[]): Promise<Project[]> {
  return Promise.all(
    projects.map(async (project) =>
      project.showStars ? { ...project, stars: await fetchGithubStars(project.github) } : project,
    ),
  );
}

export function normalizeProjectKey(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

export function projectKeys(project: Project) {
  return [project.name, project.github, project.tag, ...project.github.split("-"), ...project.name.split(/\s+/)];
}

export function findProjects(query: string) {
  const q = normalizeProjectKey(query);
  if (!q) return [];
  const exact = portfolioProjects.filter((project) => {
    const name = normalizeProjectKey(project.name);
    const slug = normalizeProjectKey(project.github);
    return name === q || slug === q;
  });
  if (exact.length) return exact;
  return portfolioProjects.filter((project) => {
    const keys = projectKeys(project).map(normalizeProjectKey).filter((key) => key.length > 2);
    return keys.some((key) => key === q || key.includes(q) || (q.length > 3 && q.includes(key)));
  });
}

export const portfolioProjects: Project[] = [
  {
    name: "Scandrop MCP",
    tag: "Spatial AI",
    liveUrl: "https://scandrop.janjs.dev/",
    iconSrc: "/project-icons/scandrop.svg",
    github: "scandrop-mcp",
    kind: "mcp",
    iconWrapperClass: "bg-[#eef3fc] p-0.5 dark:bg-[#eef3fc]",
    showStars: true,
    screenshotSrc: scandropMcpScreenshot,
    description:
      "MCP server for understanding floor plans and 3D spaces. Give any LLM a 3D scan and ask about the room.",
    chips: ["MCP", "Spatial", "3D"],
    techStack: ["Python", "MCP", "Next.js", "Three.js"],
  },
  {
    name: "Music as Code",
    tag: "Agent Skills",
    liveUrl: null,
    iconSrc: "/project-icons/music-as-code-light.png",
    darkIconSrc: "/project-icons/music-as-code-dark.png",
    github: "music-as-code",
    kind: "skill",
    showStars: true,
    screenshotSrc: musicAsCodeScreenshot,
    description: "Agent skills that turn natural-language music requests into local Strudel, LilyPond, or SuperCollider files.",
    chips: ["Skills", "Music", "Live-coding"],
    techStack: ["Strudel", "LilyPond", "SuperCollider"],
  },
  {
    name: "Tiny Utrecht",
    tag: "Paper-craft city map",
    liveUrl: "https://tiny-utrecht.janjs.dev/",
    iconSrc: "/project-icons/tiny-utrecht.svg",
    github: "tiny-utrecht",
    kind: "web",
    screenshotSrc: tinyUtrechtScreenshot,
    description:
      "Isometric paper-craft map of the whole of Utrecht, drawn from Google's 3D city with a FLUX LoRA I trained. Inspired by Boris Starkov's tiny.london.",
    chips: ["Web App", "Maps", "Generative art"],
    techStack: ["Python", "FLUX", "Gemini", "OpenSeadragon"],
  },
  {
    name: "Stroop",
    tag: "Generative Audio",
    liveUrl: "https://stroop.app",
    iconSrc: "/project-icons/stroop.svg",
    github: "stroop",
    kind: "web",
    iconWrapperClass: "bg-[#f4fbfb] p-0.5 dark:bg-[#1d4c4f]",
    screenshotSrc: stroopScreenshot,
    description: "Generate and experiment with Strudel live-coding music snippets with AI-assisted prompting.",
    chips: ["Web App", "Audio", "Generative"],
    techStack: ["Next.js", "TypeScript", "Strudel", "OpenRouter", "Convex"],
  },
  {
    name: "3D Seat Selection",
    tag: "Cinema Experience Demo",
    liveUrl: "https://cinema.janjs.dev",
    iconSrc: "/project-icons/cinema-camera.png",
    github: "cinema-3d-seat-selection",
    kind: "web",
    iconWrapperClass: "bg-[#f9efd3] p-1 dark:bg-[#d4af57]",
    screenshotSrc: cinema3dSeatSelectionScreenshot,
    description:
      "Interactive 3D cinema seat picker that lets you preview seats from their actual viewpoint in a stylized auditorium.",
    chips: ["Web App", "3D", "Interactive"],
    techStack: ["Three.js", "Vite"],
  },
  {
    name: "BiciAlerta",
    tag: "Cyclist alerts for drivers",
    liveUrl: "https://bicialerta.janjs.dev",
    iconSrc: "/project-icons/bicialerta.svg",
    github: "bicialerta",
    kind: "web",
    screenshotSrc: bicialertaScreenshot,
    description:
      "Concept app that shares a cyclist's live position so drivers nearby get a heads-up in their navigation app before the rider comes into view.",
    chips: ["Web App", "Road safety", "Concept"],
    techStack: ["HTML", "CSS", "JavaScript", "nginx GeoIP2"],
  },
  {
    name: "Heighliner",
    tag: "AI Automation",
    liveUrl: "https://heighliner.app/",
    iconSrc: "/project-icons/heighliner.svg",
    github: "heighliner",
    kind: "web",
    iconWrapperClass: "bg-[#f0f0ed] p-1 dark:bg-[#f0f0ed]",
    screenshotSrc: heighlinerScreenshot,
    description: "Map how your company works, discover opportunities, and turn them into AI-powered automation routes.",
    chips: ["Web App", "AI", "Automation"],
    techStack: ["Next.js", "TypeScript", "OpenAI", "Composio"],
  },
  {
    name: "Chordwise",
    tag: "Chord progressions",
    liveUrl: "https://chordwise.chat",
    iconSrc: "/project-icons/chordwise.svg",
    github: "chordwise",
    kind: "web",
    iconWrapperClass: "bg-[#f8f8f8] p-0.5 dark:bg-[#252525]",
    screenshotSrc: chordwiseScreenshot,
    description: "AI-powered chord progression generator for musicians exploring harmony and songwriting ideas.",
    chips: ["Web App", "AI", "Music"],
    techStack: ["Next.js", "TypeScript", "OpenAI API", "Convex"],
  },
  {
    name: "Sunny Spots",
    tag: "Find sun in your city",
    liveUrl: "https://sunnyspots.vercel.app",
    iconText: "☀️",
    darkIconText: "🌙",
    iconWrapperClass: "bg-[#fffaf0] dark:bg-[#162a4f]",
    github: "sunnyspots",
    kind: "web",
    screenshotSrc: sunnySpotsScreenshot,
    description: "Map-based app to discover when parks, cafes, and city spots receive sunlight during the day.",
    chips: ["Web App", "Maps", "Urban"],
    techStack: ["Next.js", "TypeScript", "Mapping APIs"],
  },
  {
    name: "Highlights AI",
    tag: "Sports Vision",
    liveUrl: "https://highlightsai.janjs.dev",
    iconSrc: "/project-icons/highlights-ai.svg",
    github: "highlights-ai",
    kind: "web",
    iconWrapperClass: "bg-[#fff8ef] p-0.5 dark:bg-[#63381d]",
    screenshotSrc: highlightsAiScreenshot,
    description: "Create basketball highlight reels by combining computer vision detections with scene-aware editing.",
    chips: ["Web App", "Sports", "Computer Vision"],
    techStack: ["Next.js", "Python", "Roboflow"],
  },
  {
    name: "Today's Harvest",
    tag: "Seasonal Food",
    liveUrl: null,
    iconSrc: "/project-icons/todays-harvest.png",
    github: "todays-harvest",
    kind: "mobile",
    screenshotSrc: todaysHarvestScreenshot,
    description: "Widget-focused iOS app that shows in-season produce based on your location to support fresher, local eating.",
    chips: ["Mobile App", "Food", "Seasonality"],
    techStack: ["Swift", "iOS", "Location Services"],
  },
  {
    name: "This Website",
    tag: "Personal Portfolio",
    liveUrl: null,
    iconText: "🌐",
    darkIconText: "🌐",
    github: "personal-website",
    kind: "web",
    iconWrapperClass: "bg-[#eef6ff] dark:bg-[#153857]",
    description: "Personal portfolio and project showcase built to share my engineering and product work.",
    chips: ["Web App", "Portfolio", "Frontend"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
  },
];
