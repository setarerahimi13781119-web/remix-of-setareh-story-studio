import type { PortfolioProject } from "@/data/portfolio";

export const SITE_ORIGIN = "https://setareh-portfolio.vercel.app";

export function getProjectSeo(project: PortfolioProject) {
  const title = `${project.title} | Setareh Rahimi`;
  const description = project.summary.trim().replace(/\s+/g, " ").slice(0, 160);
  const canonical = `${SITE_ORIGIN}/projects/${encodeURIComponent(project.id)}`;

  return { title, description, canonical };
}
