import { describe, expect, it } from "vitest";
import { profile, nikmehrWork, projects, work } from "@/data/portfolio";
import { categories, filterProjects, getProjectCategory } from "@/data/project-showcase";

describe("Profile contact links", () => {
  it("keeps the confirmed LinkedIn and JobVision CV destinations", () => {
    expect(profile.linkedin).toBe("https://linkedin.com/in/setare-rahimi-968a0a274");
    expect(profile.cv).toBe("https://jobvision.ir/cv/setare-rahimi-174320");
  });
});

describe("Verified portfolio project boundaries", () => {
  it("keeps the current portfolio project order and all twelve projects", () => {
    expect(projects.map((project) => project.id)).toEqual([
      "parla-perfume-ad",
      "sayeh-character-design",
      "setare-fashion-house-film",
      "khaneh-shalvar",
      "khaneh-mod-setareh",
      "moodbean",
      "random-pieces",
      "turquoise-jewelry-set",
      "turkish-coffee-packaging",
      "nikmehr",
      "stillness-wellness-spaces",
      "astree-the-emerald-hour",
    ]);
    expect(new Set(projects.map((project) => project.id)).size).toBe(12);
  });

  it("treats independent visual projects as explorations, not verified delivered roles", () => {
    expect(
      projects.filter((project) => project.status === "exploration").map((project) => project.id),
    ).toEqual([
      "parla-perfume-ad",
      "sayeh-character-design",
      "setare-fashion-house-film",
      "khaneh-shalvar",
      "khaneh-mod-setareh",
      "moodbean",
      "random-pieces",
      "turquoise-jewelry-set",
      "turkish-coffee-packaging",
      "stillness-wellness-spaces",
      "astree-the-emerald-hour",
    ]);
    expect(
      projects.filter((project) => project.status === "verified-role").map((project) => project.id),
    ).toEqual(["nikmehr"]);
  });

  it("keeps Coffee Assets described as a growing visual collection", () => {
    const coffeeAssets = projects.find((p) => p.id === "moodbean");
    expect(coffeeAssets?.title).toBe("Coffee Assets");
    expect(coffeeAssets?.scope).toContain("Coffee-themed visual asset collection");
    expect(coffeeAssets?.context).toContain("gallery currently includes eight selected images");
  });
  it("includes the ASTRE-E campaign as a standalone project", () => {
    const astre = projects.find((p) => p.id === "astree-the-emerald-hour");
    expect(astre?.title).toBe("ASTRE-E — The Emerald Hour");
    expect(astre?.scope).toContain("Two short-form campaign video presentations");
  });

  it("preserves both confirmed page destinations including the full 1001 query", () => {
    expect(nikmehrWork.pages.map((page) => page.href)).toEqual([
      "https://www.instagram.com/jenabkhan/",
      "https://www.instagram.com/1001tvshow?srtk=MXE4MHU1ZDR4dTJwYg==",
    ]);
  });

  it("retains the four published example URLs without an individual page attribution", () => {
    expect(work.map((reel) => reel.href)).toEqual([
      "https://www.instagram.com/reel/DHBNnH_sr1q/",
      "https://www.instagram.com/reel/DGNOEYosMEl/",
      "https://www.instagram.com/reel/DHN8T5PsF3a/",
      "https://www.instagram.com/reel/DG0vrqaID2v/",
    ]);
    for (const reel of work) expect(reel).not.toHaveProperty("page");
  });
});

describe("Project showcase categories", () => {
  it("assigns every portfolio project to exactly one of the five requested categories", () => {
    expect(categories.map((category) => category.id)).toEqual([
      "campaign-motion",
      "fashion-brand-worlds",
      "character-visual-exploration",
      "products-image-making",
      "spaces-environments",
    ]);
    expect(projects.every((project) => Boolean(getProjectCategory(project.id)))).toBe(true);
    expect(projects).toHaveLength(12);
  });

  it("filters projects without changing their original order", () => {
    expect(filterProjects(projects, "campaign-motion").map((project) => project.id)).toEqual([
      "parla-perfume-ad",
      "setare-fashion-house-film",
      "astree-the-emerald-hour",
    ]);
    expect(filterProjects(projects, "all")).toEqual(projects);
  });

  it("provides Persian and English category labels", () => {
    for (const category of categories) {
      expect(category.title.en.length).toBeGreaterThan(0);
      expect(category.title.fa.length).toBeGreaterThan(0);
    }
  });
});
