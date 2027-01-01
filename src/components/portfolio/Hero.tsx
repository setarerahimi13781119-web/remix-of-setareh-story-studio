import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { Reveal } from "./shared";

const identityArtwork =
  "https://www.dropbox.com/scl/fi/qvqr9usadtyvlz88bhtzb/file_0000000031dc8210ab260c3660f34e9e.png?rlkey=yfkgjtljb3i3c1v3lykyaenl3&raw=1";
const portraitVideo =
  "https://www.dropbox.com/scl/fi/9mcod1ulkfy8jej9eyjdk/904378526_1795363121570568.mp4?rlkey=hww5vo4rfmhnjp1kto3w93mko&raw=1";

export function Hero() {
  const [portraitUnavailable, setPortraitUnavailable] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(preference.matches);
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  return (
    <section id="top" aria-labelledby="hero-title" className="pm-hero pm-hero--fullbleed">
      <div className="pm-hero-discoveries" aria-hidden="true">
        <span className="pm-hero-discovery pm-hero-discovery--orbit">✳</span>
        <span className="pm-hero-discovery pm-hero-discovery--index">FORM / 001</span>
        <span className="pm-hero-discovery pm-hero-discovery--spark">✦</span>
      </div>

      <Reveal className="pm-hero-copy col-span-1 md:col-span-7">
        <p className="pm-hero-eyebrow eyebrow mb-7 flex items-center gap-3">
          <span className="pm-eyebrow-dot" aria-hidden="true" />
          <span>PORTFOLIO — 2026</span>
        </p>

        <h1 id="hero-title" className="pm-hero-title">
          AI Creative <span className="pm-hero-title-accent">Lead</span>
        </h1>

        <p className="pm-hero-tagline">AI-Driven Creative Development</p>

        <div className="pm-hero-actions">
          <a href="#work" className="pm-cta-primary pm-cta-primary--editorial">
            <span className="pm-cta-primary__label">Explore selected work</span>
            <span className="pm-cta-primary__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>

        <p className="pm-hero-availability">{profile.availability}</p>
      </Reveal>

      <Reveal className="pm-hero-visual-col col-span-1 md:col-span-5">
        <div className="pm-hero-art" aria-label="Animated portrait">
          <div className="pm-portrait-wrap">
            <div className="pm-portrait-fallback" aria-hidden="true">
              <span>Portrait</span>
              <small>Ideas in motion</small>
            </div>
            {!portraitUnavailable && (
              <video
                className="pm-portrait-video"
                autoPlay={!reducedMotion}
                controls={reducedMotion}
                muted
                loop
                playsInline
                preload={reducedMotion ? "metadata" : "auto"}
                poster={identityArtwork}
                aria-label="Animated portrait"
                onError={() => setPortraitUnavailable(true)}
              >
                <source src={portraitVideo} type="video/mp4" />
              </video>
            )}
          </div>

          <p className="pm-art-caption">
            <span className="pm-art-caption-mark" aria-hidden="true" />A little life, in motion
          </p>
          <span className="pm-art-index" aria-hidden="true">
            PM — 001 / FORM STUDY
          </span>
        </div>
      </Reveal>

      <a href="#work" className="pm-hero-mobile-cta pm-cta-primary pm-cta-primary--editorial">
        <span className="pm-cta-primary__label">Explore selected work</span>
        <span className="pm-cta-primary__arrow" aria-hidden="true">\n          ↗\n        </span>
      </a>
    </section>
  );
}
