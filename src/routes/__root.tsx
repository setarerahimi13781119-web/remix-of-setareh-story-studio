import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <main className="grain flex min-h-screen items-center justify-center bg-background px-5 py-16 text-foreground">
      <meta name="robots" content="noindex, nofollow" />
      <div className="w-full max-w-2xl border border-rule bg-card/80 px-6 py-12 text-center shadow-[0_24px_70px_rgba(38,61,53,.08)] backdrop-blur-sm sm:px-12 sm:py-16">
        <p className="eyebrow text-[#8d4a65]">SETAREH RAHIMI · PORTFOLIO</p>
        <h1 className="mt-5 font-display text-7xl italic font-normal leading-none text-foreground sm:text-8xl">
          404
        </h1>
        <h2 className="mt-5 font-display text-3xl italic font-normal leading-tight sm:text-4xl">
          This page is no longer here.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The project may have been removed or its address may have changed.
        </p>
        <p
          lang="fa"
          dir="rtl"
          className="font-persian mt-3 text-sm leading-8 text-muted-foreground"
        >
          این صفحه دیگر در دسترس نیست؛ می‌توانی به صفحهٔ اصلی برگردی و پروژه‌های منتخب را ببینی.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 bg-gradient-to-br from-white/80 to-emerald-100/40 px-6 py-3 text-sm font-semibold text-foreground shadow-[0_8px_22px_rgba(38,61,53,.10),inset_0_1px_0_rgba(255,255,255,.9)] transition-transform hover:-translate-y-0.5"
          >
            Back to home
          </Link>
          <Link
            to="/"
            hash="work"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary/20 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            Explore selected work
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Setareh Rahimi" },
      { property: "og:site_name", content: "Setareh Rahimi" },
    ],
    links: [
      { rel: "stylesheet", href: `${appCss}?v=20261230-portfolio-recovery` },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=Geist+Mono:wght@400;500;600&family=Vazirmatn:wght@400;500;600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
