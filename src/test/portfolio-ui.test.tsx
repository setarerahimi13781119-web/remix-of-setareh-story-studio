import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Hero } from "@/components/portfolio/Hero";
import { Header } from "@/components/portfolio/Portfolio";
import { CinematicShowcase } from "@/components/portfolio/CinematicShowcase";

afterEach(cleanup);

describe("Portfolio identity and visual tokens", () => {
  it("shows the approved AI Creative Lead title and subtitle in the hero", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("AI Creative Lead");
    expect(screen.getByText("AI-Driven Creative Development")).toBeInTheDocument();
  });

  it("defines a distinct frame accent for every portfolio project", () => {
    const css = readFileSync("src/styles.css", "utf8");
    const projectIds = [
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
    ];

    for (const projectId of projectIds) {
      const accentRule = css.match(
        new RegExp(
          String.raw`\.portfolio-work-card:has\([^)]*${projectId}[^)]*\)\s*\{[^}]*--cover-accent:\s*#[0-9a-f]{6}[^}]*\}`,
          "i",
        ),
      );
      expect(accentRule, `Missing project accent for ${projectId}`).not.toBeNull();
    }
  });

  it("lets each project card provide its own translucent frame accent", () => {
    const css = readFileSync("src/styles.css", "utf8");
    const triggerRules = css.match(/\.portfolio-cover-trigger\s*\{[^}]*\}/g) ?? [];

    expect(triggerRules.length).toBeGreaterThan(0);
    expect(triggerRules.every((rule) => !rule.includes("--cover-accent"))).toBe(true);
    expect(css).toContain(
      '.portfolio-work-card:has(.portfolio-art-frame[data-project="astree-emerald-hour"]) {',
    );
    expect(css).toContain("--cover-accent: #0e9f6e;");
  });
});

describe("Responsive navigation", () => {
  it("opens the mobile navigation and closes it after selecting a section", () => {
    render(<Header />);

    const menuButton = screen.getByRole("button", { name: "Menu" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(menuButton);

    const mobileNavigation = screen.getByRole("navigation", { name: "Mobile" });
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(within(mobileNavigation).getByRole("link", { name: "Work" })).toHaveAttribute(
      "href",
      "#work",
    );

    fireEvent.click(within(mobileNavigation).getByRole("link", { name: "Work" }));

    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Cinematic selected work gallery", () => {
  it("renders the approved one-project-at-a-time gallery with 10 selected projects", () => {
    render(<CinematicShowcase />);

    expect(screen.getByRole("region", { name: "Selected creative projects" })).toBeInTheDocument();
    expect(screen.getByText("SELECTED WORLDS / 10 PROJECTS")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Parla — Perfume Campaign" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /EXPLORE PROJECT/ })).toHaveAttribute(
      "href",
      "/work/parla-perfume-ad",
    );
  });

  it("keeps the hero portrait clear and preserves staged gallery reveal/return interactions", () => {
    const hero = readFileSync("src/components/portfolio/Hero.tsx", "utf8");
    const showcase = readFileSync("src/components/portfolio/CinematicShowcase.tsx", "utf8");
    const route = readFileSync("src/routes/work/$projectId.tsx", "utf8");

    expect(hero).not.toContain("pm-dragonfly-petal");
    expect(hero).not.toContain("pm-petal-veins");
    expect(hero).toContain("pm-portrait-wrap");
    expect(showcase).toContain("spatial-panel--opening");
    expect(showcase).toContain("gallery-return-settle");
    expect(showcase).toContain("portfolio-active-index");
    expect(showcase).toContain("spatial-showcase__sound-controls");
    expect(showcase).toContain("spatial-showcase__cursor");
    expect(showcase).toContain('data-performance={threeMode === "full" ? "full" : "lite"}');
    expect(showcase).toContain("spatial-panel__media-fallback");
    expect(route).toContain("portfolio-return-bloom");
  });

  it("provides vertical mobile and horizontal desktop layouts, autoplay, manual controls and reduced-motion support", () => {
    const source = readFileSync("src/components/portfolio/CinematicShowcase.tsx", "utf8");

    expect(source).toContain("@media(max-width:700px)");
    expect(source).toContain("rotateX(-20deg)");
    expect(source).toContain("rotateY(-29deg)");
    expect(source).toContain("window.setInterval");
    expect(source).toContain("6500");
    expect(source).toContain("prefers-reduced-motion: reduce");
    expect(source).toContain("Pause automatic gallery");
    expect(source).toContain("Resume automatic gallery");
  });
});
