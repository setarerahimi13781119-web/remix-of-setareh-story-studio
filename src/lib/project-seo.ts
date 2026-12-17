import type { PortfolioProject } from "@/data/portfolio";

export const SITE_ORIGIN = "https://setareh-portfolio.vercel.app";

function truncateAtWord(value: string, maxLength: number) {
  if (value.length <= maxLength) return value;
  return `${value
    .slice(0, maxLength - 3)
    .replace(/\\s+\\S*$/, "")
    .trimEnd()}…`;
}

export function getProjectSeo(project: PortfolioProject) {
  const title = `${project.title} | Setareh Rahimi`;
  const normalizedSummary = project.summary.trim().replace(/\\s+/g, " ");
  const description = truncateAtWord(normalizedSummary, 160);
  const canonical = `${SITE_ORIGIN}/projects/${encodeURIComponent(project.id)}`;

  return { title, description, canonical };
}
