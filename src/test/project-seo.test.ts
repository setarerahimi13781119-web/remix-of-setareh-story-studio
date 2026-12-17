import { describe, expect, it } from "vitest";

import { projects } from "@/data/portfolio";
import { getProjectSeo, SITE_ORIGIN } from "@/lib/project-seo";

describe("Project SEO routes", () => {
  it("provides a unique canonical URL and non-empty metadata for all thirteen projects", () => {
    const seo = projects.map(getProjectSeo);
    expect(projects).toHaveLength(13);
    expect(projects.some((project) => project.id === "the-jewel-edit")).toBe(true);
    expect(projects.some((project) => project.id === "junoon-podcast")).toBe(false);
    expect(new Set(seo.map((item) => item.canonical)).size).toBe(13);

    for (const item of seo) {
      expect(item.canonical.startsWith(`${SITE_ORIGIN}/projects/`)).toBe(true);
      expect(item.title).toContain("Setareh Rahimi");
      expect(item.description.length).toBeGreaterThan(0);
      expect(item.description.length).toBeLessThanOrEqual(160);
    }
  });
});
