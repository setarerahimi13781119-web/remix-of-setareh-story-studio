import { Link, createFileRoute } from "@tanstack/react-router";

const videos = {
  "the-emerald-hour": {
    name: "ASTRE-E — THE EMERALD HOUR",
    description:
      "A luxury jewellery campaign film for ASTRE-E, built around an emerald-toned visual direction.",
    contentUrl:
      "https://www.dropbox.com/scl/fi/31s1vbtg6bymkbnlht63h/ASTR-E-THE-EMERALD-HOUR.mp4?rlkey=jwrtvotfyqkblvu9vld62letq&st=xkw7lioi&raw=1",
    thumbnailUrl:
      "https://ucff99202e476558f0349ea69bb2.previews.dropboxusercontent.com/p/thumb/ADRKQWiwpC8Osdg9qRzva9BmZDm0XtIxbR-wyjrSDz-AhVjkhvp6moaDTamH9KRfQr3JR0QgY9TQMA9y_sBKUrXYlVC_VOXxr78Ff0jdRZSa20M3ecSDflNl_RTBnZCEQspuBKGsct_g3h84Pt2sizsfSnAfbSkiKaAb0Cki59rxR_jK3ZTXWfsYngq2IdQe5GpmY31DdJfEoHfcykH58seqqNzpTHUdEegVZzIDTpK4vG6u5LH-2MnkhIesiRaMmEwlotggiDZmbcK9VYK12ao2rIY0lnJYssfQwnlUWRdbzKTaJq3Mam8Jz5HV4rIxoWEpugbNOqq310nDhq0Qk3ycSKXl8NE-qlRQ_lSWdffi3hS0CcyGc7oUVYPRm30whsWKY92fvHeEINHvvsz7UK7lhJnnqdBWkamXAZnZGMJHcfxqGKI2tUKBuEupXOaZv2eSQMkT_MTw1bzsbomE949G1DRyAH_zbzU92OPuAKBz30VqxaZe8yJXx1Wv8T1x2D5QVRyuUY0GoC4TOpNNBa4NIzo9IePBkJYM4HMSJT-JUJjYL9VP0Espu-IlgJBXiUiXTmnIYFzKdEFHX5C9LHaoSwsPGyt0SKtpYDx7j3SQjgaqHGELcAl91c-NlLQfvLI/p.jpeg?size=640x480&size_mode=3",
    uploadDate: "2026-12-21T15:01:35Z",
    pageTitle: "ASTRE-E — THE EMERALD HOUR | Campaign Film",
  },
  "model-film": {
    name: "ASTRE-E — Model Film",
    description:
      "A model-led jewellery campaign film from the ASTRE-E visual concept.",
    contentUrl:
      "https://www.dropbox.com/scl/fi/xgty9od0anxyywd8rmz0q/astree_new_model.mp4?rlkey=ej1sdbtotoyji3y8b88nsfhu9&st=xb1sz7&raw=1",
    thumbnailUrl:
      "https://uc25f445725155c3c90de3f28e71.previews.dropboxusercontent.com/p/thumb/ADRTMXzj845hH37DYLSW0p9aHYWKgCORe5MkJ4xLFjQSggBGrvGrTRhUYKR7zRUe8Oh1TlncdlAk8p-gnv_S80rgenbMqRleSYsQHZPdgZREZfoQ1P4mLQY_MlSm5M1Ua1_mdwCRtb-7PZ-SDldvncIcqsy3bOz5DRV5I0kkGVv43lw1pJV4hx4ua2FT2OXR5XP9VUbHDygaFcy1AzAtsHnoy9gTD5o35XE8uELag3v2lKWg1WBhpiP4c9UY6MYYbOhMa0hZZyIX8i9AFKhHe8vIDPDBWWmlQ6D9-tNCh2I9OuHdpyzZtmMxglZ4h6J9cpd7Z2e4x9PvULTOZmHLVoK0kuEBbLgcVfPHb3XKsiZyB_I1ddTVs8whNCz4R1Ctu8WRrpVwCEItMFAYjJx1-Ha3p_CGpTY31HvN3VzYjo0ULE0f49-N0gLEqQhD9W31swlkNt2mbBeGzJG3yrjQPlBn/p.jpeg?size=640x480&size_mode=3",
    uploadDate: "2026-12-22T08:12:44Z",
    pageTitle: "ASTRE-E — Model Film | Campaign Video",
  },
} as const;

type VideoId = keyof typeof videos;

export const Route = createFileRoute("/videos/$videoId")({
  head: ({ params }) => {
    const video = videos[params.videoId as VideoId];
    if (!video) {
      return {
        meta: [
          { title: "Video not found | Setareh Rahimi" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    const canonical = `https://setareh-portfolio.vercel.app/videos/${params.videoId}`;
    return {
      links: [{ rel: "canonical", href: canonical }],
      meta: [
        { title: video.pageTitle },
        { name: "description", content: video.description },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:type", content: "video.other" },
        { property: "og:title", content: video.pageTitle },
        { property: "og:description", content: video.description },
        { property: "og:url", content: canonical },
        { property: "og:video", content: video.contentUrl },
        { property: "og:video:type", content: "video/mp4" },
        { property: "og:image", content: video.thumbnailUrl },
      ],
    };
  },
  component: VideoWatchPage,
});

function VideoWatchPage() {
  const { videoId } = Route.useParams();
  const video = videos[videoId as VideoId];

  if (!video) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-3xl">Video unavailable</h1>
        <Link to="/" className="mt-6 underline underline-offset-4">
          Return to portfolio
        </Link>
      </main>
    );
  }

  const pageUrl = `https://setareh-portfolio.vercel.app/videos/${videoId}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.name,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate,
    contentUrl: video.contentUrl,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: "Setareh Rahimi",
    },
    mainEntityOfPage: pageUrl,
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-5 py-10 md:px-10 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Link
        to="/projects/astree-the-emerald-hour"
        className="mb-8 inline-flex w-fit text-sm text-muted-foreground underline underline-offset-4"
      >
        Back to ASTRE-E campaign
      </Link>
      <h1 className="font-display text-3xl leading-tight md:text-5xl">{video.name}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {video.description}
      </p>
      <figure className="mt-8 w-full">
        <video
          controls
          playsInline
          preload="metadata"
          poster={video.thumbnailUrl}
          className="aspect-video max-h-[760px] w-full bg-black object-contain"
        >
          <source src={video.contentUrl} type="video/mp4" />
          Your browser does not support the video element.
        </video>
        <figcaption className="mt-3 text-xs text-muted-foreground">
          ASTRE-E · The Emerald Hour campaign · Creative direction and AI-driven visual development
        </figcaption>
      </figure>
    </main>
  );
}
