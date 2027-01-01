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
          <a href="#work" className="pm-cta-primary">
            Explore selected work <span aria-hidden="true">↓</span>
          </a>
        </div>

        <p className="pm-hero-availability">{profile.availability}</p>
      </Reveal>

      <Reveal className="pm-hero-visual-col col-span-1 md:col-span-5">
        <div className="pm-hero-art" aria-label="Playful Matter portrait and sculptural artwork">
          <div
            className="pm-sculpture-stage"
            aria-hidden="true"
            onPointerMove={(event) => {
              if (event.pointerType !== "mouse") return;
              const bounds = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - bounds.left) / bounds.width - 0.5;
              const y = (event.clientY - bounds.top) / bounds.height - 0.5;
              event.currentTarget.style.setProperty("--petal-tilt-x", `${x * 11}deg`);
              event.currentTarget.style.setProperty("--petal-tilt-y", `${-y * 8}deg`);
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty("--petal-tilt-x", "0deg");
              event.currentTarget.style.setProperty("--petal-tilt-y", "0deg");
            }}
          >
            <svg className="sr-only" aria-hidden="true" focusable="false">
              <defs>
                <filter
                  id="pm-liquid-warp"
                  x="-35%"
                  y="-35%"
                  width="170%"
                  height="170%"
                  colorInterpolationFilters="sRGB"
                >
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.014 0.021"
                    numOctaves="2"
                    seed="8"
                    result="liquidNoise"
                  >
                    <animate
                      attributeName="baseFrequency"
                      values="0.010 0.015;0.022 0.012;0.013 0.024;0.010 0.015"
                      dur="7.2s"
                      repeatCount="indefinite"
                    />
                  </feTurbulence>
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="liquidNoise"
                    scale="20"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  >
                    <animate
                      attributeName="scale"
                      values="16;30;20;27;16"
                      dur="6.4s"
                      repeatCount="indefinite"
                    />
                  </feDisplacementMap>
                </filter>
                <filter
                  id="pm-cloud-merge"
                  x="-45%"
                  y="-45%"
                  width="190%"
                  height="190%"
                  colorInterpolationFilters="sRGB"
                >
                  <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="cloudBlur" />
                  <feColorMatrix
                    in="cloudBlur"
                    type="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 15 -5.7"
                    result="cloudMass"
                  />
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.018 0.026"
                    numOctaves="3"
                    seed="17"
                    result="cloudNoise"
                  >
                    <animate
                      attributeName="baseFrequency"
                      values="0.014 0.021;0.024 0.032;0.017 0.027;0.014 0.021"
                      dur="11s"
                      repeatCount="indefinite"
                    />
                  </feTurbulence>
                  <feDisplacementMap
                    in="cloudMass"
                    in2="cloudNoise"
                    scale="17"
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="softCloudEdge"
                  >
                    <animate
                      attributeName="scale"
                      values="11;21;15;11"
                      dur="9s"
                      repeatCount="indefinite"
                    />
                  </feDisplacementMap>
                  <feGaussianBlur in="softCloudEdge" stdDeviation="1.2" />
                </filter>
              </defs>
            </svg>
            <svg
              className="pm-sculpture pm-dragonfly-petal"
              viewBox="0 0 800 760"
              role="img"
              aria-label="Translucent emerald biomorphic petal sculpture with dragonfly-wing veins"
              focusable="false"
            >
              <defs>
                <linearGradient id="petal-glass" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e4f8ee" stopOpacity=".94" />
                  <stop offset="28%" stopColor="#a7e8c5" stopOpacity=".78" />
                  <stop offset="62%" stopColor="#0e9f6e" stopOpacity=".84" />
                  <stop offset="100%" stopColor="#101613" stopOpacity=".92" />
                </linearGradient>
                <linearGradient id="petal-rim" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#fff7ea" stopOpacity=".1" />
                  <stop offset="48%" stopColor="#fff" stopOpacity=".85" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity=".66" />
                </linearGradient>
                <radialGradient id="petal-light" cx="32%" cy="24%" r="76%">
                  <stop offset="0%" stopColor="#fff" stopOpacity=".78" />
                  <stop offset="44%" stopColor="#a7e8c5" stopOpacity=".16" />
                  <stop offset="100%" stopColor="#101613" stopOpacity=".12" />
                </radialGradient>
                <filter id="petal-shadow" x="-30%" y="-30%" width="160%" height="170%">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="18" result="blur" />
                  <feOffset dy="24" dx="8" result="offset" />
                  <feComponentTransfer>
                    <feFuncA type="linear" slope=".24" />
                  </feComponentTransfer>
                  <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <clipPath id="petal-clip">
                  <path d="M405 48C548 73 694 190 704 342C717 518 570 682 386 708C229 730 88 625 94 467C99 326 207 133 405 48Z" />
                </clipPath>
              </defs>
              <g className="pm-petal-back" filter="url(#petal-shadow)">
                <path
                  d="M360 100C505 36 680 141 720 286C762 440 626 594 470 638C342 674 184 616 152 482C119 343 211 166 360 100Z"
                  fill="#a7e8c5"
                  fillOpacity=".3"
                  stroke="#fff"
                  strokeOpacity=".54"
                  strokeWidth="3"
                />
              </g>
              <g className="pm-petal-front" filter="url(#petal-shadow)">
                <path
                  d="M405 48C548 73 694 190 704 342C717 518 570 682 386 708C229 730 88 625 94 467C99 326 207 133 405 48Z"
                  fill="url(#petal-glass)"
                  stroke="url(#petal-rim)"
                  strokeWidth="5"
                />
                <path
                  d="M405 48C548 73 694 190 704 342C717 518 570 682 386 708C229 730 88 625 94 467C99 326 207 133 405 48Z"
                  fill="url(#petal-light)"
                />
                <g clipPath="url(#petal-clip)" className="pm-petal-veins">
                  <path
                    d="M160 640C310 492 455 322 657 125M160 640C320 562 495 482 731 422M160 640C280 510 340 337 405 48M160 640C212 463 205 306 246 176M160 640C380 634 550 581 702 530M160 640C248 580 390 560 514 560"
                    fill="none"
                    stroke="#e4f8ee"
                    strokeOpacity=".68"
                    strokeWidth="3.2"
                  />
                  <path
                    d="M240 565C212 492 194 420 183 342M286 514C270 438 273 360 289 286M338 460C343 383 375 298 425 226M394 410C442 350 506 295 572 262M455 356C526 342 596 352 668 376M506 302C563 278 624 241 670 202M275 584C350 590 428 580 498 558M340 524C418 518 498 494 565 461M400 466C478 451 553 426 622 392"
                    fill="none"
                    stroke="#101613"
                    strokeOpacity=".24"
                    strokeWidth="2"
                  />
                  <path
                    d="M184 342C218 355 253 373 289 400M246 176C270 213 288 248 305 286M425 226C443 264 455 307 455 356M572 262C582 302 588 338 584 374M514 560C532 520 548 488 565 461"
                    fill="none"
                    stroke="#fff7ea"
                    strokeOpacity=".62"
                    strokeWidth="2"
                  />
                  <path
                    d="M120 500C240 430 330 360 405 250"
                    fill="none"
                    stroke="#fce7f3"
                    strokeOpacity=".32"
                    strokeWidth="7"
                  />
                </g>
                <path
                  d="M405 48C548 73 694 190 704 342C717 518 570 682 386 708C229 730 88 625 94 467C99 326 207 133 405 48Z"
                  fill="none"
                  stroke="#fff"
                  strokeOpacity=".52"
                  strokeWidth="2"
                />
              </g>
              <ellipse
                cx="340"
                cy="170"
                rx="150"
                ry="42"
                fill="#fff"
                fillOpacity=".12"
                transform="rotate(-34 340 170)"
              />
            </svg>
          </div>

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
      <style>{`
        .pm-dragonfly-petal{overflow:visible;mix-blend-mode:normal;opacity:.98;transform:perspective(1100px) rotateX(var(--petal-tilt-y,0deg)) rotateY(var(--petal-tilt-x,0deg));transform-origin:52% 52%;transition:transform 520ms cubic-bezier(.2,.8,.2,1);filter:drop-shadow(0 28px 36px rgba(24,62,51,.18))}
        .pm-petal-back{transform-origin:50% 50%;animation:pm-petal-back-float 8s ease-in-out infinite}
        .pm-petal-front{transform-origin:52% 52%;animation:pm-petal-unfold 8.5s cubic-bezier(.45,0,.2,1) infinite}
        .pm-petal-veins{transform-origin:50% 50%;transition:transform 900ms cubic-bezier(.2,.8,.2,1)}
        .pm-sculpture-stage:hover .pm-petal-back{animation-play-state:paused;transform:translate3d(-12px,8px,0) rotate(-3deg)}
        .pm-sculpture-stage:hover .pm-petal-front{animation:none;transform:translate3d(12px,-7px,0) rotate(2deg)}
        .pm-sculpture-stage:hover .pm-petal-veins{transform:translate3d(4px,-3px,0) scale(1.012)}
        @keyframes pm-petal-unfold{0%,100%{transform:rotate(-2deg) scale(.985)}48%{transform:rotate(2.5deg) scale(1.025)}}
        @keyframes pm-petal-back-float{0%,100%{transform:translate3d(0,0,0) rotate(0)}50%{transform:translate3d(-8px,10px,0) rotate(-2deg)}}
        @media(prefers-reduced-motion:reduce){.pm-dragonfly-petal,.pm-petal-back,.pm-petal-front{animation:none!important;transition:none!important;transform:none!important}}
      `}</style>
    </section>
  );
}
