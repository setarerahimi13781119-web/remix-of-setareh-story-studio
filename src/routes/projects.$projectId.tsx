import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ProjectCaseStudy } from "@/components/portfolio/SelectedWork";
import { projects } from "@/data/portfolio";
import { getProjectSeo, SITE_ORIGIN } from "@/lib/project-seo";

const ASTREE_VIDEO_METADATA = [
  {
    name: "ASTRE-E — THE EMERALD HOUR",
    uploadDate: "2026-12-21T15:01:35Z",
    description:
      "The Emerald Hour: a short-form luxury jewellery campaign film developed around an emerald-toned visual direction.",
    contentUrl:
      "https://www.dropbox.com/scl/fi/31s1vbtg6bymkbnlht63h/ASTR-E-THE-EMERALD-HOUR.mp4?rlkey=jwrtvotfyqkblvu9vld62letq&st=xkw7lioi&raw=1",
    thumbnailUrl:
      "https://www.dropbox.com/scl/fi/z71q5e8x2t4wfb6rmtana/Screenshot_20261226_000431_Chrome.jpg?rlkey=7dvzb6yvw3jl9gyxhqk74b2mg&raw=1",
  },
  {
    name: "ASTRE-E — Model Film",
    uploadDate: "2026-12-22T08:12:44Z",
    description:
      "A second short-form model film from the ASTRE-E jewellery campaign concept.",
    contentUrl:
      "https://www.dropbox.com/scl/fi/xgty9od0anxyywd8rmz0q/astree_new_model.mp4?rlkey=ej1sdbtotoyji3y8b88nsfhu9&st=xb1sz7&raw=1",
    thumbnailUrl:
      "https://www.dropbox.com/scl/fi/z71q5e8x2t4wfb6rmtana/Screenshot_20261226_000431_Chrome.jpg?rlkey=7dvzb6yvw3jl9gyxhqk74b2mg&raw=1",
  },
];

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
  const projectIndex = projects.findIndex((item) => item.id === projectId);

  if (!project) {
    return (
      <main
        className="grain flex min-h-screen items-center justify-center bg-background px-6"
      >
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

  const projectUrl = `${SITE_ORIGIN}/projects/${encodeURIComponent(project.id)}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        url: projectUrl,
        creator: {
          "@type": "Person",
          name: "Setareh Rahimi",
        },
        genre: project.category,
        keywords: [project.category, project.role],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Portfolio",
            item: SITE_ORIGIN,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
      ...(project.id === "astree-the-emerald-hour"
        ? ASTREE_VIDEO_METADATA.map((video) => ({
            "@type": "VideoObject",
            name: video.name,
            description: video.description,
            contentUrl: video.contentUrl,
            thumbnailUrl: video.thumbnailUrl,
            uploadDate: video.uploadDate,
            inLanguage: "en",
            publisher: {
              "@type": "Person",
              name: "Setareh Rahimi",
            },
            isPartOf: {
              "@type": "CreativeWork",
              name: "ASTRE-E — The Emerald Hour",
              url: projectUrl,
            },
          }))
        : []),
    ],
  };

  return (
    <div className="grain min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main className="mx-auto w-full max-w-5xl px-5 py-10 md:px-10 md:py-16">
        <Link
          to="/"
          hash="work"
          className="mb-12 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"

        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to selected work
        </Link>
        <ProjectCaseStudy project={project} />
        <nav
          aria-label="Project navigation"
          className="mt-14 grid gap-3 border-t border-rule pt-6 sm:grid-cols-2"
        >
          {[
            {
              label: "Previous project",
              project: projects[(projectIndex - 1 + projects.length) % projects.length],
            },
            {
              label: "Next project",
              project: projects[(projectIndex + 1) % projects.length],
            },
          ].map((item) => (
            <Link
              key={item.label}
              to="/projects/$projectId"
              params={{ projectId: item.project.id }}
              className="group flex min-h-24 flex-col justify-between border border-rule p-4 transition-colors hover:border-accent hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"

            >
              <span className="eyebrow">{item.label}</span>
              <span
                className="mt-4 font-display text-xl leading-tight transition-colors group-hover:text-accent"
              >
                {item.project.title}
              </span>
            </Link>
          ))}
        </nav>
        <footer
          className="mt-14 border-t border-rule pt-6 text-xs text-muted-foreground"
        >
          © {new Date().getFullYear()} Setareh Rahimi ·{" "}
          <a href={SITE_ORIGIN} className="underline underline-offset-4">
            Portfolio
          </a>
        </footer>
      </main>
    </div>
  );
}
