import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { projects } from "@/data/portfolio";
import { getProjectSeo, SITE_ORIGIN } from "@/lib/project-seo";

describe("Project SEO routes", () => {
  it("provides a unique canonical URL and non-empty metadata for all thirteen projects", () => {
    const seo = projects.map(getProjectSeo);
    expect(projects).toHaveLength(13);
    expect(projects.some((project) => project.id === "the-jewel-edit")).toBe(false);
    expect(projects.some((project) => project.id === "touch-ups")).toBe(true);
    expect(projects.some((project) => project.id === "junoon-podcast")).toBe(false);
    expect(new Set(seo.map((item) => item.canonical)).size).toBe(13);

    for (const item of seo) {
      expect(item.canonical.startsWith(`${SITE_ORIGIN}/projects/`)).toBe(true);
      expect(item.title).toContain("Setareh Rahimi");
      expect(item.description.length).toBeGreaterThan(0);
      expect(item.description.length).toBeLessThanOrEqual(160);
    }
  });

  it("keeps the sitemap aligned with the thirteen active project routes", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    expect(sitemap).not.toContain("/projects/the-jewel-edit");
    expect(sitemap).not.toContain("junoon");
    expect(sitemap).toContain("/projects/touch-ups");
    for (const project of projects) {
      expect(sitemap).toContain(`${SITE_ORIGIN}/projects/${project.id}`);
    }
    const projectUrls = sitemap.split("<loc>").filter((url) => url.includes("/projects/"));
    expect(projectUrls).toHaveLength(13);
  });

  it("truncates long SEO descriptions at a word boundary", () => {
    const project = projects[0];
    const description = getProjectSeo({
      ...project,
      summary: "A carefully composed portfolio project description. ".repeat(8),
    }).description;
    expect(description.endsWith("…")).toBe(true);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(description).not.toContain("descrip…");
  });
});
