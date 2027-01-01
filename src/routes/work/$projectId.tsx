import { createFileRoute, notFound } from "@tanstack/react-router";
import { projects } from "@/data/portfolio";
import { ProjectMedia } from "@/components/portfolio/SelectedWork";

const siteUrl = "https://setareh-portfolio.vercel.app";
const coverImages: Record<string, { src: string; alt: string }> = {
  "parla-perfume-ad": {
    src: "https://www.dropbox.com/scl/fi/8y91i4ep19hykupkpg3tj/lv_0_20261119214004.jpg?rlkey=yfk7l4lwc8pnxis336n27rpoz&raw=1",
    alt: "Parla perfume campaign visual",
  },
  "sayeh-character-design": {
    src: "https://www.dropbox.com/scl/fi/xxgfqf8ji9jqbjazo79kp/file_00000000056081f4a18d01e5b1e0b733.png?rlkey=t8lyhkljeu0gtoiqcrypvm1n9&raw=1",
    alt: "SAYEH original character design",
  },
  "setare-fashion-house-film": {
    src: `${siteUrl}/images/setare-fashion-house-cover.svg`,
    alt: "Setare Fashion House autumn collection self-directed fashion film",
  },
  "khaneh-shalvar": {
    src: "https://www.dropbox.com/scl/fi/9opb0khn2jedpgufmwtvl/copilot_image_1794860807764.png?rlkey=1rebrjfdhj9dqjbevync482ub&raw=1",
    alt: "Khaneh Shalvar autumn fashion campaign",
  },
  "khaneh-mod-setareh": {
    src: "https://www.dropbox.com/scl/fi/aauapjumfqco4xyrk75w4/file_0000000022b4920a9aed7e4fd7c37322.png?rlkey=d0ml58kezanv5vvg128tom76c&raw=1",
    alt: "Khaneh Mod Setareh fashion storefront hero visual",
  },
  moodbean: {
    src: "https://www.dropbox.com/scl/fi/niwau2i7okvwh0o2whh2v/ai-image-generator-1.jpg?rlkey=buddyp8xmtvpwkjzbutdnvd60&raw=1",
    alt: "Coffee rituals visual study",
  },
  "turquoise-jewelry-set": {
    src: "https://www.dropbox.com/scl/fi/xu02n0326lzvadfh33fp6/final_carousel_slide_2_profile.jpg?rlkey=4pt5kfu7ajf95ni41a1une5i8&raw=1",
    alt: "Turquoise jewelry set AI-generated product concept",
  },
  "turkish-coffee-packaging": {
    src: "https://www.dropbox.com/scl/fi/kvfuw5kdovtngybol6ia0/lv_0_20260919130442.jpg?rlkey=h11cbdjbe82q6ztuygi7zq91g&raw=1",
    alt: "Turkish coffee packaging concept",
  },
  nikmehr: {
    src: `${siteUrl}/assets/portfolio/nikmehr-v2.webp`,
    alt: "Nikmehr content publishing work",
  },
  "stillness-wellness-spaces": {
    src: `${siteUrl}/assets/portfolio/stillness-2.webp`,
    alt: "STILLNESS wellness space visual concept",
  },
  "astree-emerald-hour": {
    src: "https://www.dropbox.com/scl/fi/4t8hwtjy5nwjkr2h866pk/lv_0_20261227235515.jpg?rlkey=9h2x892ndqwwymwo8wbkgj8dc&raw=1",
    alt: "ASTRÉE The Emerald Hour fashion and jewellery campaign visual",
  },
};

export const Route = createFileRoute("/work/$projectId")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.id === params.projectId);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) throw notFound();
    const project = loaderData.project;
    const canonical = `${siteUrl}/work/${project.id}`;
    const description = project.summary.slice(0, 300);
    const cover = coverImages[project.id];
    const meta = [
      { title: `${project.title} | Setareh Rahimi` },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:type", content: "article" },
      { property: "og:title", content: `${project.title} | Setareh Rahimi` },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: cover ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: `${project.title} | Setareh Rahimi` },
      { name: "twitter:description", content: description },
    ];
    if (cover) meta.push({ property: "og:image", content: cover.src } as (typeof meta)[number]);
    return {
      meta,
      links: [{ rel: "canonical", href: canonical }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${canonical}#creative-work`,
            name: project.title,
            headline: project.title,
            description: project.summary,
            genre: project.category,
            url: canonical,
            inLanguage: "en",
            creator: {
              "@type": "Person",
              name: "Setareh Rahimi",
              url: siteUrl,
            },
            ...(cover ? { image: cover.src } : {}),
          }),
        },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const cover = coverImages[project.id];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-5 py-10 md:px-10 md:py-16">
        <a
          href="/#work"
          onClick={() => {
            try {
              sessionStorage.setItem("portfolio-return-bloom", "1");
            } catch {
              // Return navigation remains available if storage is restricted.
            }
          }}
          className="eyebrow inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Back to selected work
        </a>
        <header className="mt-14 max-w-4xl">
          <p className="eyebrow text-accent">
            {project.category} ·{" "}
            {project.status === "verified-role" ? "Verified role" : "Independent exploration"}
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </header>

        <div className="mt-14 grid gap-12 border-t border-rule pt-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">Role</p>
            <p className="mt-3 leading-relaxed text-accent">{project.role}</p>
          </div>
          <div>
            <p className="eyebrow">Project overview</p>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              {project.context}
            </p>
          </div>
        </div>

        <section className="mt-12 grid gap-6 border-t border-rule pt-10 md:grid-cols-[1fr_2fr]">
          <h2 className="eyebrow">Scope of work</h2>
          <ul className="space-y-3">
            {project.scope.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="text-accent">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {cover && (
          <figure className="mt-12 overflow-hidden border border-rule bg-card">
            <img src={cover.src} alt={cover.alt} className="max-h-[780px] w-full object-contain" />
          </figure>
        )}

        <div className="mt-12">
          <ProjectMedia projectId={project.id} />
        </div>

        {project.liveUrl && (
          <p className="mt-8">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-accent pb-2 text-sm text-accent transition-opacity hover:opacity-70"
            >
              View related project reference <span aria-hidden="true">↗</span>
            </a>
          </p>
        )}

        <p className="mt-12 border-t border-rule pt-8 text-sm leading-relaxed text-muted-foreground">
          {project.note}
        </p>
      </div>
    </main>
  );
}
