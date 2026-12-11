type ArchiveItem = {
  href: string;
  label: string;
  description: string;
  poster?: string;
  video?: string;
  privatePreview?: "rover" | "systems";
};

const privateSiteUrl = (process.env.NEXT_PUBLIC_PRIVATE_SITE_URL ?? "https://private.epushkina.com").replace(/\/$/, "");

export const archiveItems: ArchiveItem[] = [
  { href: "/lucid-bots", poster: "/media/covers/lucid-bots.png", video: "/media/card-previews/lucid-bots.mp4", label: "Lucid Bots", description: "Product storytelling & motion design" },
  { href: "/claude", poster: "/media/covers/claude.png", video: "/media/card-previews/claude.mp4", label: "Claude Artifacts", description: "Concept development, UI animation & sound design" },
  { href: "/oss4ai", poster: "/media/posters/agents-together.jpg", video: "/media/card-previews/oss4ai.mp4", label: "OSS4AI", description: "Editorial strategy & motion systems in Remotion" },
  { href: "/seattle-startup-summit", poster: "/media/covers/seattle.png", video: "/media/card-previews/seattle-startup-summit.mp4", label: "Seattle Startup Summit", description: "Art direction, brand identity & motion design" },
  { href: `${privateSiteUrl}/yandex-rover/`, video: "/media/card-previews/yandex-rover.mp4", privatePreview: "rover", label: "Private case study", description: "Visual direction & AI-assisted production" },
  { href: `${privateSiteUrl}/how/`, video: "/media/card-previews/how-private.mp4", privatePreview: "systems", label: "Private case study", description: "Art direction & AI-assisted animation" },
  { href: "/heygen", poster: "/media/heygen/poster.png", video: "/media/card-previews/heygen.mp4", label: "HeyGen Creator Campaign", description: "Creator-led social campaign" },
  { href: "/how-do-we-see", poster: "/media/covers/how-do-we-see.jpg", video: "/media/card-previews/how-do-we-see.mp4", label: "How Do We See?", description: "Explainer animation" },
  { href: "/double-slit-experiment", poster: "/media/covers/double-slit.jpg", video: "/media/card-previews/double-slit.mp4", label: "Double-Slit Experiment", description: "Explainer animation" },
  { href: "/logo-animation-summit-invest", poster: "/media/covers/summit-invest.png", video: "/media/card-previews/summit-invest.mp4", label: "SummitInvest", description: "Logo design, animation & sound design" },
  { href: "/sony-music-entertainment", poster: "/media/covers/sony.png", video: "/media/card-previews/sony.mp4", label: "Sony Music Entertainment", description: "Motion design for music promos" },
];

export const caseStudies = [
  ...archiveItems.filter((item) => !item.privatePreview),
  { href: "/animated-character", label: "Animated Character" },
  ...archiveItems.filter((item) => item.privatePreview),
];
