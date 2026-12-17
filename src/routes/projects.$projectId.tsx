import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ProjectCaseStudy } from "@/components/portfolio/SelectedWork";
import { projects } from "@/data/portfolio";
import { getProjectSeo, SITE_ORIGIN } from "@/lib/project-seo";

export const Route = createFileRoute("/projects/$projectId")({
  head: ({ params }) => {
    const project = projects.find((item) => item.id === params.projectId);
    if (!project) {
      return {
        meta: [
          { title: "Project not found | Setareh Rahimi" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }

    const seo = getProjectSeo(project);
    return {
      links: [{ rel: "canonical", href: seo.canonical }],
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:site_name", content: "Setareh Rahimi" },
        { property: "og:title", content: seo.title },
        { property: "og:description", content: seo.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: seo.canonical },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: seo.title },
        { name: "twitter:description", content: seo.description },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { projectId } = Route.useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <main className="grain flex min-h-screen items-center justify-center bg-background px-6">
        <div className="max-w-lg text-center">
          <p className="eyebrow">404 · Project not found</p>
          <h1 className="mt-4 font-display text-4xl">This project is unavailable.</h1>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 text-sm underline underline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <div className="grain min-h-screen bg-background">
      <main className="mx-auto w-full max-w-5xl px-5 py-10 md:px-10 md:py-16">
        <Link
          to="/"
          className="mb-12 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to portfolio
        </Link>
        <ProjectCaseStudy project={project} />
        <footer className="mt-14 border-t border-rule pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Setareh Rahimi ·{" "}
          <a href={SITE_ORIGIN} className="underline underline-offset-4">
            Portfolio
          </a>
        </footer>
      </main>
    </div>
  );
}
