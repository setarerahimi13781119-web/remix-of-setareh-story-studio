import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Hero } from "@/components/portfolio/Hero";
import { Header } from "@/components/portfolio/Portfolio";
import { SelectedWork } from "@/components/portfolio/SelectedWork";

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
      const projectMarker = `data-project="${projectId}"`;
      const markerIndex = css.lastIndexOf(projectMarker);
      expect(markerIndex).toBeGreaterThanOrEqual(0);

      const selectorStart = css.lastIndexOf(".portfolio-work-card:has(", markerIndex);
      expect(selectorStart).toBeGreaterThanOrEqual(0);

      const ruleEnd = css.indexOf("}", markerIndex);
      const rule = css.slice(selectorStart, ruleEnd);
      expect(rule).toMatch(/--cover-accent:\s*#[0-9a-f]{6}/i);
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
    expect(css).toContain("--cover-accent: #087653;");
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

describe("Selected work interactions", () => {
  it("renders the current expandable project categories", () => {
    render(<SelectedWork />);

    for (const title of [
      "Campaign & Motion",
      "Fashion & Brand Worlds",
      "Character & Visual Exploration",
      "Products & Image-making",
      "Spaces & Environments",
    ]) {
      expect(screen.getByRole("button", { name: new RegExp(title) })).toBeInTheDocument();
    }

    expect(
      screen.getByRole("button", { name: "Open latest project: ASTRÉE — THE EMERALD HOUR" }),
    ).toBeInTheDocument();
  });

  it("uses a static poster for the Setare Fashion House card instead of autoplaying its film", () => {
    const source = readFileSync("src/components/portfolio/SelectedWork.tsx", "utf8");
    const cardMedia = source.match(
      /project\.id === "setare-fashion-house-film" \? \(([\s\S]*?)\) : project\.id === "nikmehr"/,
    )?.[1];

    expect(cardMedia).toContain('/images/setare-fashion-house-cover.svg');
    expect(cardMedia).not.toContain("autoPlay");
    expect(cardMedia).not.toContain("setareFashionFilmVideo");
  });

  it("opens a labelled project dialog from its expanded category and closes it with Escape", async () => {
    render(<SelectedWork />);

    fireEvent.click(screen.getByRole("button", { name: /Campaign & Motion/ }));
    fireEvent.click(screen.getByRole("button", { name: "View Nikmehr project" }));

    const dialog = await screen.findByRole("dialog", { name: "Nikmehr" });
    expect(dialog).toHaveTextContent("Content coordination & publishing");
    expect(dialog).toHaveTextContent("Jenab Khan and 1001");

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" });

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
