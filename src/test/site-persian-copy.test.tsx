import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProjectCaseStudy, SelectedWork } from "@/components/portfolio/SelectedWork";
import { projects } from "@/data/portfolio";

describe("Portfolio project cards", () => {
  it("does not render the removed Touch Ups project", () => {
    render(<SelectedWork />);
    expect(screen.queryByRole("link", { name: /touch ups project/i })).not.toBeInTheDocument();
  });
});

describe("Khaneh Shalvar Persian campaign copy", () => {
  it("links the project card to its own case-study URL", () => {
    render(<SelectedWork />);
    expect(screen.getByRole("link", { name: /view Khaneh Shalvar project/i })).toHaveAttribute(
      "href",
      "/projects/khaneh-shalvar",
    );
  });

  it("shows the approved slogan in the project details with RTL direction", () => {
    const project = projects.find((item) => item.id === "khaneh-shalvar");
    if (!project) throw new Error("Khaneh Shalvar project is missing");
    render(<ProjectCaseStudy project={project} />);

    const slogan = screen.getByText("از صفر تا صد استایل پاییزت رو از خانه شلوار بخر");
    expect(slogan).toBeInTheDocument();
    expect(slogan).toHaveAttribute("dir", "rtl");
    expect(slogan).toHaveClass("font-persian");
  });
});
