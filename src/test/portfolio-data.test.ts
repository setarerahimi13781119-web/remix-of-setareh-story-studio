import { describe, expect, it } from "vitest";
import {
  profile,
  nikmehrWork,
  projects,
  portfolioProjectOrder,
  work,
  capabilities,
  experience,
} from "@/data/portfolio";

describe("Profile contact links", () => {
  it("keeps the confirmed LinkedIn and JobVision CV destinations", () => {
    expect(profile.linkedin).toBe("https://linkedin.com/in/setareh-rahimi-968a0a274");
    expect(profile.cv).toBe("https://jobvision.ir/cv/setareh-rahimi-174320");
  });

  it("uses valid secure external destinations", () => {
    for (const url of [profile.linkedin, profile.cv]) {
      expect(new URL(url).protocol).toBe("https:");
    }
  });
});

describe("Portfolio project integrity", () => {
  it("keeps the complete portfolio project set in the intended order", () => {
    expect(projects.map((project) => project.id)).toEqual([
      "parla-perfume-ad",
      "sayeh-character-design",
      "setare-fashion-house-film",
      "khaneh-shalvar",
      "khaneh-mod-setareh",
      "moodbean",
      "turquoise-jewelry-set",
      "turkish-coffee-packaging",
      "nikmehr",
      "stillness-wellness-spaces",
      "astree-emerald-hour",
    ]);
    const galleryProjects = projects.filter((project) => project.id !== "nikmehr");
    expect(new Set(projects.map((project) => project.id)).size).toBe(11);
    const orderedGalleryProjects = [...galleryProjects].sort(
      (a, b) =>
        portfolioProjectOrder.indexOf(a.id as (typeof portfolioProjectOrder)[number]) -
        portfolioProjectOrder.indexOf(b.id as (typeof portfolioProjectOrder)[number]),
    );
    expect(orderedGalleryProjects.map((project) => project.id)).toEqual([...portfolioProjectOrder]);
    expect(galleryProjects).toHaveLength(10);
    // Final structure decision (2027-01-01): 10 gallery projects + Nikmehr as
    // the Experience-linked 11th page. No placeholder projects are added to
    // reach the superseded 13-project checklist target.
    expect(projects).toHaveLength(11);
    expect(portfolioProjectOrder).toHaveLength(10);
    expect(portfolioProjectOrder).not.toContain("nikmehr");
    expect(
      projects.some((project) =>
        ["junoon", "junoon-podcast", "random-pieces", "touch-ups", "jewel-edit"].includes(
          project.id,
        ),
      ),
    ).toBe(false);
  });

  it("distinguishes verified work, explorations and team collaboration", () => {
    expect(
      projects.filter((project) => project.status === "verified-role").map((p) => p.id),
    ).toEqual(["nikmehr"]);
    expect(projects.filter((project) => project.status === "exploration").map((p) => p.id)).toEqual(
      [
        "parla-perfume-ad",
        "sayeh-character-design",
        "setare-fashion-house-film",
        "khaneh-shalvar",
        "khaneh-mod-setareh",
        "moodbean",
        "turquoise-jewelry-set",
        "turkish-coffee-packaging",
        "stillness-wellness-spaces",
        "astree-emerald-hour",
      ],
    );
    expect(projects.every((project) => project.status !== "team-collaboration")).toBe(true);
  });

  it("keeps ASTRÉE campaign copy aligned with its six still visuals and two motion pieces", () => {
    const astree = projects.find((project) => project.id === "astree-emerald-hour");
    expect(astree).toBeDefined();
    expect(astree?.summary).toContain("six coordinated");
    expect(astree?.context).toContain("six product and campaign stills");
    expect(astree?.scope).toContain("Six supporting product and editorial visuals");
  });

  it("requires every project to have a unique id and complete case-study content", () => {
    for (const project of projects) {
      expect(project.id.trim()).not.toBe("");
      expect(project.title.trim()).not.toBe("");
      expect(project.role.trim()).not.toBe("");
      expect(project.summary.trim()).not.toBe("");
      expect(project.context.trim()).not.toBe("");
      expect(project.scope.length).toBeGreaterThan(0);
      expect(project.note.trim()).not.toBe("");
    }
  });
});

describe("Verified Nikmehr work", () => {
  it("preserves both confirmed page destinations including the full 1001 query", () => {
    expect(nikmehrWork.pages.map((page) => page.href)).toEqual([
      "https://www.instagram.com/jenabkhan/",
      "https://www.instagram.com/1001tvshow?srtk=MXE4MHU1ZDR4dTJwYg==",
    ]);
  });

  it("retains the four published example URLs without individual page attribution", () => {
    expect(work.map((reel) => reel.href)).toEqual([
      "https://www.instagram.com/reel/DHBNnH_sr1q/",
      "https://www.instagram.com/reel/DGNOEYosMEl/",
      "https://www.instagram.com/reel/DHN8T5PsF3a/",
      "https://www.instagram.com/reel/DG0vrqaID2v/",
    ]);
    for (const reel of work) expect(reel).not.toHaveProperty("page");
  });
});

describe("Portfolio sections", () => {
  it("provides non-empty capability and experience content", () => {
    expect(capabilities.length).toBeGreaterThan(0);
    expect(experience.length).toBeGreaterThan(0);
    for (const item of capabilities) {
      expect(item.name.trim()).not.toBe("");
      expect(item.note.trim()).not.toBe("");
    }
    for (const item of experience) {
      expect(item.role.trim()).not.toBe("");
      expect(item.org.trim()).not.toBe("");
      expect(item.period.trim()).not.toBe("");
      expect(item.description.trim()).not.toBe("");
    }
  });
});
