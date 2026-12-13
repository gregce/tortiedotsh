import openSourceMetrics from "./open-source-metrics.json";

const tortieMetrics = openSourceMetrics.projects.find((project) => project.id === "tortie");
export const githubStars = typeof tortieMetrics?.stars === "number" ? tortieMetrics.stars : null;
export const githubStarsLabel = githubStars === null
  ? null
  : new Intl.NumberFormat("en-US", {
      notation: githubStars >= 1_000 ? "compact" : "standard",
      maximumFractionDigits: 1,
    }).format(githubStars).toLowerCase();
export const githubAriaLabel = githubStars === null
  ? "Tortie on GitHub"
  : "Tortie on GitHub, " + githubStars.toLocaleString("en-US") + " " + (githubStars === 1 ? "star" : "stars");
