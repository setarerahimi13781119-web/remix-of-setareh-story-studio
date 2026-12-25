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
      "https://ucff99202e476558f0349ea69bb2.previews.dropboxusercontent.com/p/thumb/ADRKQWiwpC8Osdg9qRzva9BmZDm0XtIxbR-wyjrSDz-AhVjkhvp6moaDTamH9KRfQr3JR0QgY9TQMA9y_sBKUrXYlVC_VOXxr78Ff0jdRZSa20M3ecSDflNl_RTBnZCEQspuBKGsct_g3h84Pt2sizsfSnAfbSkiKaAb0Cki59rxR_jK3ZTXWfsYngq2IdQe5GpmY31DdJfEoHfcykH58seqqNzpTHUdEegVZzIDTpK4vG6u5LH-2MnkhIesiRaMmEwlotggiDZmbcK9VYK12ao2rIY0lnJYssfQwnlUWRdbzKTaJq3Mam8Jz5HV4rIxoWEpugbNOqq310nDhq0Qk3ycSKXl8NE-qlRQ_lSWdffi3hS0CcyGc7oUVYPRm30whsWKY92fvHeEINHvvsz7UK7lhJnnqdBWkamXAZnZGMJHcfxqGKI2tUKBuEupXOaZv2eSQMkT_MTw1bzsbomE949G1DRyAH_zbzU92OPuAKBz30VqxaZe8yJXx1Wv8T1x2D5QVRyuUY0GoC4TOpNNBa4NIzo9IePBkJYM4HMSJT-JUJjYL9VP0Espu-IlgJBXiUiXTmnIYFzKdEFHX5C9LHaoSwsPGyt0SKtpYDx7j3SQjgaqHGELcAl91c-NlLQfvLI/p.jpeg?size=640x480&size_mode=3",
  },
  {
    name: "ASTRE-E — Model Film",
    uploadDate: "2026-12-22T08:12:44Z",
    description:
      "A second short-form model film from the ASTRE-E jewellery campaign concept.",
    contentUrl:
      "https://www.dropbox.com/scl/fi/xgty9od0anxyywd8rmz0q/astree_new_model.mp4?rlkey=ej1sdbtotoyji3y8b88nsfhu9&st=xb1sz7&raw=1",
    thumbnailUrl:
      "https://uc25f445725155c3c90de3f28e71.previews.dropboxusercontent.com/p/thumb/ADRTMXzj845hH37DYLSW0p9aHYWKgCORe5MkJ4xLFjQSggBGrvGrTRhUYKR7zRUe8Oh1TlncdlAk8p-gnv_S80rgenbMqRleSYsQHZPdgZREZfoQ1P4mLQY_MlSm5M1Ua1_mdwCRtb-7PZ-SDldvncIcqsy3bOz5DRV5I0kkGVv43lw1pJV4hx4ua2FT2OXR5XP9VUbHDygaFcy1AzAtsHnoy9gTD5o35XE8uELag3v2lKWg1WBhpiP4c9UY6MYYbOhMa0hZZyIX8i9AFKhHe8vIDPDBWWmlQ6D9-tNCh2I9OuHdpyzZtmMxglZ4h6J9cpd7Z2e4x9PvULTOZmHLVoK0kuEBbLgcVfPHb3XKsiZyB_I1ddTVs8whNCz4R1Ctu8WRrpVwCEItMFAYjJx1-Ha3p_CGpTY31HvN3VzYjo0ULE0f49-N0gLEqQhD9W31swlkNt2mbBeGzJG3yrjQPlBn/p.jpeg?size=640x480&size_mode=3",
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
            { label: "Next project", project: projects[(projectIndex + 1) % projects.length] },
          ].map((item) => (
            <Link
              key={item.label}
              to="/projects/$projectId"
              params={{ projectId: item.project.id }}
              className="group flex min-h-24 flex-col justify-between border border-rule p-4 transition-colors hover:border-accent hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="eyebrow">{item.label}</span>
              <span className="mt-4 font-display text-xl leading-tight transition-colors group-hover:text-accent">
                {item.project.title}
              </span>
            </Link>
          ))}
        </nav>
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
