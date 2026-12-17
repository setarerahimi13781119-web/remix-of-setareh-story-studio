import type { PortfolioProject } from "@/data/portfolio";

export const SITE_ORIGIN = "https://setareh-portfolio.vercel.app";

export function getProjectSeo(project: PortfolioProject) {
  const title = `${project.title} | Setareh Rahimi`;
  const normalizedSummary = project.summary.trim().replace(/\s+/g, " ");
  const description =
    normalizedSummary.length <= 160
      ? normalizedSummary
      : `${normalizedSummary.slice(0, 157).replace(/\s+\S*$/, "").trimEnd()}…`;
  const canonical = `${SITE_ORIGIN}/projects/${encodeURIComponent(project.id)}`;

  return { title, description, canonical };
}
