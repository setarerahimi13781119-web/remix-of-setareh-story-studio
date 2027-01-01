import { useEffect, useMemo, useRef, useState } from "react";
import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  WheelEvent as ReactWheelEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { portfolioProjectOrder, projects } from "@/data/portfolio";

type ProjectVisual = {
  src: string;
  type?: "image" | "video";
  alt: string;
  treatment: string;
  accent: string;
  kicker: string;
  note: string;
  fit?: "cover" | "contain";
  poster?: string;
};

const visuals: Record<string, ProjectVisual> = {
  "astree-emerald-hour": {
    src: "https://www.dropbox.com/scl/fi/vv0w8ra45lqfjb18n64nf/660239905_1798465492386791.mp4?rlkey=wqst36a1k8xykd6pkqtjem2a1&raw=1",
    type: "video",
    poster:
      "https://www.dropbox.com/scl/fi/4t8hwtjy5nwjkr2h866pk/lv_0_20261227235515.jpg?rlkey=9h2x892ndqwwymwo8wbkgj8dc&raw=1",
    alt: "ASTRÉE — The Emerald Hour campaign film",
    treatment: "emerald",
    accent: "#477a62",
    kicker: "THE EMERALD HOUR",
    note: "A cinematic fashion story shaped by emerald light, movement and atmosphere.",
    fit: "contain",
  },
  "sayeh-character-design": {
    src: "https://www.dropbox.com/scl/fi/xxgfqf8ji9jqbjazo79kp/file_00000000056081f4a18d01e5b1e0b733.png?rlkey=t8lyhkljeu0gtoiqcrypvm1n9&raw=1",
    alt: "SAYEH original character design",
    treatment: "lilac",
    accent: "#477a62",
    kicker: "CHARACTER STUDY",
    note: "An original character revealed through expression, proportion and detail.",
    fit: "contain",
  },
  "setare-fashion-house-film": {
    src: "https://www.dropbox.com/scl/fi/ekhldz7uwyjlww1o6s5eq/VID_20261118_085945_038_bsl.mp4?rlkey=51mztc574pp8rb9faplrqyxq9&raw=1",
    type: "video",
    alt: "Setare Fashion House autumn collection film",
    poster: "/assets/portfolio/setare-fashion-cover.jpg",
    treatment: "rose",
    accent: "#477a62",
    kicker: "FASHION IN MOTION",
    n
…[1 chars truncated — re-run with head/grep/tail for full output]…
-panel--offset--2{z-index:2;transform:translate(calc(-50% - 158% + var(--drag-x)),calc(-50% + var(--drag-y))) rotateY(43deg) translateZ(-245px) scale(.68);opacity:.58;filter:saturate(.9) brightness(.94)}
        .spatial-panel__image,.spatial-panel__image img,.spatial-panel__image video{position:absolute;inset:0;width:100%;height:100%;display:block}
        .spatial-panel__image img,.spatial-panel__image video{object-fit:contain;background:transparent}
        .spatial-panel__glass{position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(128deg,rgba(255,255,255,.22),color-mix(in srgb,var(--panel-accent) 12%,transparent) 22%,transparent 48%,rgba(255,255,255,.13) 76%,color-mix(in srgb,var(--panel-accent) 12%,transparent));box-shadow:inset 0 0 0 1px rgba(255,255,255,.34),inset 0 0 44px rgba(255,255,255,.08)}
        .spatial-panel__label{position:absolute;left:6%;right:6%;bottom:5%;display:grid;gap:.35rem;text-align:left;color:#fff;text-shadow:0 2px 16px rgba(0,0,0,.4);opacity:0;transform:translateY(8px);transition:opacity 260ms ease,transform 260ms ease}
        .spatial-panel--active .spatial-panel__label{opacity:1;transform:none}
        .spatial-panel__label:before{content:"";position:absolute;inset:-1rem -1rem -.7rem;z-index:-1;background:linear-gradient(0deg,rgba(18,44,35,.68),transparent);border-radius:0 0 14px 14px}
        .spatial-panel__label small{font:700 .56rem var(--font-mono);letter-spacing:.16em;color:color-mix(in srgb,var(--panel-accent) 65%,white)}
        .spatial-panel__label strong{font:500 clamp(1.05rem,1.8vw,1.6rem)/1.12 var(--font-display);letter-spacing:-.025em}
        .spatial-panel__number{position:absolute;right:5%;top:4%;font:italic 1rem Georgia,serif;color:color-mix(in srgb,var(--panel-accent) 55%,white);text-shadow:0 1px 10px rgba(0,0,0,.22)}
        .spatial-showcase__hint{position:absolute;z-index:6;left:0;right:0;bottom:2.5%;display:flex;justify-content:center;gap:1rem;align-items:center;color:color-mix(in srgb,var(--foreground,#101613) 56%,transparent);font:600 .52rem var(--font-mono);letter-spacing:.14em;pointer-events:none}
        .spatial-showcase__hint i{color:var(--showcase-accent);font-style:normal}
        .spatial-showcase__details{display:flex;align-items:end;justify-content:space-between;gap:2rem;margin:.2rem auto 0;max-width:1740px}
        .spatial-showcase__kicker{margin:0 0 .55rem;color:var(--showcase-accent);font:700 .62rem var(--font-mono);letter-spacing:.15em}
        .spatial-showcase__kicker span{color:color-mix(in srgb,var(--foreground,#101613) 46%,transparent)}
        .spatial-showcase__details h2{margin:0;color:var(--foreground,#101613);font:500 clamp(1.8rem,4vw,3.2rem)/1.05 var(--font-display);letter-spacing:-.045em}
        .spatial-showcase__details p:last-child{max-width:58ch;margin:.65rem 0 0;color:color-mix(in srgb,var(--foreground,#101613) 68%,transparent);font-size:.9rem;line-height:1.6}
        .spatial-showcase__details a{display:inline-flex;align-items:center;gap:.65rem;flex:none;padding:.85rem 0;border-bottom:1px solid var(--showcase-accent);color:var(--foreground,#101613);text-decoration:none;font:700 .62rem var(--font-mono);letter-spacing:.12em}
        .spatial-showcase__controls{display:flex;align-items:center;justify-content:space-between;gap:.75rem;max-width:1740px;margin:.8rem auto 0}
        .spatial-showcase__controls button{display:grid;place-items:center;width:42px;height:42px;border:1px solid color-mix(in srgb,var(--foreground,#101613) 22%,transparent);border-radius:50%;background:rgba(255,255,255,.24);color:var(--foreground,#101613);cursor:pointer;transition:background .22s,transform .22s}
        .spatial-showcase__controls button:hover{background:color-mix(in srgb,var(--showcase-accent) 20%,white);transform:translateY(-2px)}
        .spatial-showcase__controls svg{width:17px;height:17px}
        .spatial-showcase__controls button:disabled{opacity:.35;cursor:not-allowed}
        .spatial-showcase__controls .spatial-showcase__arrow{width:52px;height:52px;background:#101613;color:#fff7ea;border-color:#101613;box-shadow:0 4px 0 #a7e8c5}
        .spatial-showcase__controls .spatial-showcase__arrow:hover{background:#477a62;box-shadow:0 4px 0 #101613}
        .spatial-showcase__controls .spatial-showcase__arrow svg{width:20px;height:20px}
        .spatial-showcase__dots{display:flex;align-items:center;gap:.35rem}
        .spatial-showcase__dots button{display:grid;place-items:center;width:38px;height:38px;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--foreground,#101613) 35%,transparent);background:transparent;color:color-mix(in srgb,var(--foreground,#101613) 65%,transparent);font:700 .62rem var(--font-mono);letter-spacing:.05em;cursor:pointer;transition:all .22s ease;box-shadow:none}
        .spatial-showcase__dots button:hover{border-color:#101613;color:#101613;transform:translateY(-2px)}
        .spatial-showcase__dots button.is-active{background:#101613;color:#a3e635;border-color:#101613;box-shadow:0 3px 0 #db2777;transform:scale(1.08)}
        .spatial-showcase__dots button:focus-visible{outline:2px solid #db2777;outline-offset:2px}
        .spatial-showcase__mobile-list{display:none}
        @media(max-width:700px){
          .spatial-showcase{padding:.35rem 0 .8rem;margin:.8rem auto}
          .spatial-showcase__topline{font-size:.46rem;letter-spacing:.07em;margin:0 .6rem .25rem}
          .spatial-showcase__gallery{height:auto;min-height:0;overflow:visible;perspective:none;background:none;touch-action:pan-y}
          .spatial-showcase__wall,.spatial-showcase__hint{display:none}
          .spatial-showcase__mobile-list{display:grid;gap:1.15rem;padding:.65rem .55rem .25rem}
          .spatial-showcase__mobile-card{display:grid;gap:.7rem;width:100%;min-width:0;padding:0;border:0;background:transparent;color:var(--foreground,#101613);text-align:left;cursor:pointer}
          .spatial-showcase__mobile-media{position:relative;display:block;width:100%;height:clamp(250px,78vw,430px);overflow:hidden;border:1px solid color-mix(in srgb,var(--showcase-accent) 30%,rgba(255,255,255,.85));border-radius:16px;background:linear-gradient(145deg,rgba(255,255,255,.75),color-mix(in srgb,var(--showcase-accent) 10%,#fff7ea));box-shadow:0 14px 32px rgba(16,22,19,.09)}
          .spatial-showcase__mobile-media img,.spatial-showcase__mobile-media video{display:block;width:100%;height:100%;object-fit:contain;background:transparent}
          .spatial-showcase__mobile-card-caption{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.75rem;padding:0 .25rem .3rem}
          .spatial-showcase__mobile-card-caption>span{color:var(--showcase-accent);font:600 .58rem var(--font-mono);letter-spacing:.12em}
          .spatial-showcase__mobile-card-caption strong{font:500 clamp(1.25rem,5.2vw,1.7rem)/1.12 var(--font-display);letter-spacing:-.035em}
          .spatial-showcase__mobile-card-caption svg{width:18px;height:18px;color:var(--showcase-accent)}
          .spatial-showcase__details,.spatial-showcase__controls{display:none}
          .spatial-showcase__topline>span:last-child{display:none}
          .spatial-panel{width:min(78vw,calc(48vh * var(--panel-ratio)));height:auto;aspect-ratio:var(--panel-ratio);max-height:48vh;border-radius:15px}
          .spatial-panel--active{transform:translate(calc(-50% + var(--drag-x)),calc(-50% + var(--drag-y))) translateZ(75px) scale(1.015)}
          .spatial-panel--offset-1{transform:translate(calc(-50% + var(--drag-x)),calc(-50% + 67% + var(--drag-y))) rotateX(-20deg) translateZ(-65px) scale(.78)}
          .spatial-panel--offset--1{transform:translate(calc(-50% + var(--drag-x)),calc(-50% - 67% + var(--drag-y))) rotateX(20deg) translateZ(-65px) scale(.78)}
          .spatial-panel--offset-2{transform:translate(calc(-50% + var(--drag-x)),calc(-50% + 125% + var(--drag-y))) rotateX(-32deg) translateZ(-145px) scale(.62)}
          .spatial-panel--offset--2{transform:translate(calc(-50% + var(--drag-x)),calc(-50% - 125% + var(--drag-y))) rotateX(32deg) translateZ(-145px) scale(.62)}
          .spatial-showcase__hint{font-size:.42rem;gap:.55rem;bottom:1.5%;flex-wrap:wrap}
          .spatial-showcase__details{display:block;margin:0 .65rem}
          .spatial-showcase__details h2{font-size:clamp(1.65rem,7vw,2.3rem)}
          .spatial-showcase__details p:last-child{font-size:.8rem}
          .spatial-showcase__details a{margin-top:.75rem}
          .spatial-showcase__controls{margin:.75rem .65rem 0;flex-wrap:wrap;justify-content:center}
          .spatial-showcase__controls button{width:36px;height:36px}
          .spatial-showcase__controls .spatial-showcase__arrow{width:48px;height:48px}
          .spatial-showcase__dots{order:5;width:100%;justify-content:center;gap:.3rem}
          .spatial-showcase__dots button{width:36px;height:36px;font-size:.58rem}
        }
        @media(hover:hover) and (pointer:fine){.spatial-panel:not(.spatial-panel--active):hover{opacity:1;filter:none}.spatial-panel--active:hover{box-shadow:0 34px 96px rgba(16,22,19,.2),0 0 0 1px color-mix(in srgb,var(--panel-accent) 48%,transparent)}}
        @media(prefers-reduced-motion:reduce){.spatial-panel,.spatial-panel__label,.spatial-showcase__controls button{transition:none!important}}

        .spatial-panel__layer{position:absolute;inset:4.5%;z-index:2;border:1px solid rgba(255,255,255,.42);border-radius:inherit;pointer-events:none;opacity:.22;transform:translate3d(0,0,24px);transition:transform 380ms cubic-bezier(.16,1,.3,1),opacity 300ms ease}
        .spatial-panel__layer--one{inset:7% 4% 5% 6%;border-color:rgba(255,255,255,.6);clip-path:polygon(0 0,100% 0,94% 100%,5% 94%)}
        .spatial-panel__layer--two{inset:3% 7% 8% 3%;border-color:color-mix(in srgb,var(--panel-accent) 60%,white);clip-path:polygon(7% 0,100% 8%,92% 100%,0 90%)}
        .spatial-panel--active .spatial-panel__layer{opacity:.42}
        .spatial-panel--offset-1 .spatial-panel__layer--one,.spatial-panel--offset--1 .spatial-panel__layer--one{transform:translate3d(10px,0,-22px) rotateY(8deg)}
        .spatial-panel--offset-2 .spatial-panel__layer--two,.spatial-panel--offset--2 .spatial-panel__layer--two{transform:translate3d(-12px,0,-36px) rotateY(-10deg)}
        .spatial-panel__petal{position:absolute;z-index:5;left:50%;top:50%;width:62%;height:78%;border:1px solid rgba(255,255,255,.74);border-radius:82% 18% 72% 28%/64% 32% 68% 36%;background:linear-gradient(145deg,rgba(232,255,245,.5),rgba(14,159,110,.24) 58%,rgba(236,72,153,.22));box-shadow:inset 0 0 24px rgba(255,255,255,.22),0 18px 42px rgba(16,22,19,.16);opacity:0;pointer-events:none;transform:translate(-50%,-50%) scale(.55) rotate(-24deg)}
        .spatial-panel__petal--one{clip-path:ellipse(48% 50% at 50% 50%)}
        .spatial-panel__petal--two{width:48%;height:70%;transform:translate(-50%,-50%) scale(.45) rotate(36deg)}
        .spatial-panel__petal--three{width:42%;height:62%;transform:translate(-50%,-50%) scale(.4) rotate(82deg)}
        .spatial-panel--opening{z-index:30!important;transform:translate(-50%,-50%) translateZ(520px) scale(1.48)!important;opacity:1!important;filter:none!important;transition:transform 980ms cubic-bezier(.12,.86,.18,1),opacity 780ms ease}
        .spatial-panel--opening .spatial-panel__image{animation:petal-image-reveal 980ms cubic-bezier(.12,.86,.18,1) both}
        .spatial-panel--opening .spatial-panel__petal{opacity:.88;animation:petal-reveal 980ms cubic-bezier(.16,1,.3,1) both}
        .spatial-panel--opening .spatial-panel__petal--two{animation-delay:35ms}
        .spatial-panel--opening .spatial-panel__petal--three{animation-delay:70ms}
        .spatial-panel--opening .spatial-panel__layer--one{transform:translate3d(-26px,-14px,170px) rotate(-8deg);opacity:.9}
        .spatial-panel--opening .spatial-panel__layer--two{transform:translate3d(24px,16px,210px) rotate(7deg);opacity:.9}
        .spatial-showcase[data-opening="true"] .spatial-showcase__details,.spatial-showcase[data-opening="true"] .spatial-showcase__controls{opacity:0;transition:opacity 360ms ease}
        .spatial-showcase[data-returning="true"] .spatial-panel{animation:gallery-return-settle 1120ms cubic-bezier(.16,1,.3,1) both}
        .spatial-showcase[data-returning="true"] .spatial-panel--active{animation-delay:80ms}
        .spatial-showcase__controls button{border-radius:999px;box-shadow:0 8px 22px rgba(16,22,19,.1),inset 0 1px 0 rgba(255,255,255,.86);background:linear-gradient(145deg,rgba(255,255,255,.7),rgba(167,232,197,.2))}
        .spatial-showcase__controls button:active{transform:translateY(3px) scale(.98);box-shadow:0 2px 7px rgba(16,22,19,.12),inset 0 2px 5px rgba(16,22,19,.12)}
        .spatial-showcase__sound-controls{display:flex;align-items:center;gap:.45rem;margin-left:auto}
        .spatial-showcase__sound-controls button{display:flex;align-items:center;gap:.4rem;width:auto;min-height:38px;padding:0 .8rem;font:600 .52rem var(--font-mono);letter-spacing:.08em}
        .spatial-showcase__sound-controls button[aria-pressed="true"]{border-color:var(--showcase-accent);background:color-mix(in srgb,var(--showcase-accent) 16%,white)}
        .spatial-showcase__sound-controls svg{width:14px;height:14px}
        @keyframes petal-reveal{0%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(-36deg)}48%{opacity:.95}100%{opacity:0;transform:translate(-50%,-50%) scale(1.65) rotate(28deg)}}
        @keyframes petal-image-reveal{0%{filter:blur(0);transform:scale(1)}42%{filter:blur(1.5px);transform:scale(1.08)}100%{filter:blur(0);transform:scale(1.18)}}
        @keyframes gallery-return-settle{0%{filter:blur(3px);opacity:.35;translate:0 18px}70%{filter:blur(0);opacity:1;translate:0 -4px}100%{filter:none;opacity:var(--panel-opacity,1);translate:0 0}}
        @media(max-width:700px){.spatial-panel--opening{transform:translate(-50%,-50%) translateZ(240px) scale(1.18)!important}.spatial-showcase__sound-controls{gap:.25rem}.spatial-showcase__sound-controls button{min-height:34px;padding:0 .55rem}.spatial-showcase__sound-controls span{display:none}}
        @media(prefers-reduced-motion:reduce){.spatial-panel--opening,.spatial-panel--opening .spatial-panel__petal,.spatial-panel--opening .spatial-panel__image,.spatial-showcase[data-returning="true"] .spatial-panel{animation:none!important;transition:none!important;transform:none!important}}

        .spatial-showcase__cursor{position:absolute;z-index:14;left:var(--cursor-x,50%);top:var(--cursor-y,50%);display:flex;align-items:center;gap:9px;pointer-events:none;opacity:0;transform:translate(12px,14px);transition:opacity 160ms ease}
        .spatial-showcase__gallery.has-custom-cursor .spatial-showcase__cursor{opacity:1}
        .spatial-showcase__cursor-mark{position:relative;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:linear-gradient(145deg,#e4f8ee 0%,#a7e8c5 38%,#0e9f6e 100%);color:#101613;font:italic 700 1rem var(--font-display);box-shadow:0 5px 14px rgba(16,22,19,.3),inset 0 1px 0 rgba(255,255,255,.9)}
        .spatial-showcase__cursor-label{display:inline-flex;align-items:center;gap:4px;padding:7px 11px;border:1px solid rgba(255,255,255,.76);border-radius:999px;background:rgba(255,255,255,.78);box-shadow:0 7px 20px rgba(16,22,19,.13),inset 0 1px 0 #fff;color:#101613;font:700 .52rem var(--font-mono);letter-spacing:.1em;}
        .spatial-panel__view{position:absolute;z-index:8;top:4%;left:4%;display:inline-flex;align-items:center;gap:4px;padding:.45rem .65rem;border:1px solid rgba(255,255,255,.72);border-radius:999px;background:rgba(255,255,255,.78);box-shadow:0 5px 16px rgba(16,22,19,.12);color:#101613;font:700 .52rem var(--font-mono);letter-spacing:.1em;opacity:0;transform:translateY(5px);transition:opacity 240ms ease,transform 240ms ease;pointer-events:none;}
        .spatial-panel:hover .spatial-panel__view,.spatial-panel:focus-visible .spatial-panel__view{opacity:1;transform:none}
        @media(hover:hover) and (pointer:fine){.spatial-showcase__gallery.has-custom-cursor,.spatial-showcase__gallery.has-custom-cursor button{cursor:none}}
        @media(max-width:700px){.spatial-showcase__cursor{display:none}.spatial-panel__view{display:none}}

        .spatial-panel__media-fallback{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 32%,rgba(220,235,226,.92),rgba(14,159,110,.22) 62%,rgba(16,22,19,.72));color:#fff7ea;text-align:center}
        .spatial-panel__media-fallback img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.28;filter:blur(3px) saturate(.72)}
        .spatial-panel__media-fallback span{position:relative;z-index:1;max-width:78%;font:italic 500 clamp(1rem,2.6vw,2rem)/1.15 var(--font-display);text-shadow:0 2px 18px rgba(0,0,0,.24)}
        .spatial-showcase[data-performance="lite"] .spatial-showcase__ambient{filter:none;opacity:.38;animation:none}
        .spatial-showcase[data-performance="lite"] .spatial-panel__glass{backdrop-filter:none;-webkit-backdrop-filter:none}
        .spatial-showcase[data-performance="lite"] .spatial-panel__petal{backdrop-filter:none;box-shadow:0 8px 20px rgba(16,22,19,.1)}
        .spatial-showcase[data-performance="lite"] .spatial-panel:not(.spatial-panel--active){filter:none}
        .spatial-panel__wing{position:absolute;inset:0;z-index:3;border-radius:inherit;overflow:hidden;pointer-events:none;opacity:.55;mix-blend-mode:screen}
        .spatial-panel__wing svg{display:block;width:100%;height:100%}
        .spatial-panel:not(.spatial-panel--active) .spatial-panel__wing{opacity:.18}
        @media(max-width:700px){.spatial-panel__glass{display:none}.spatial-panel__wing{opacity:.4}.spatial-showcase__gallery{perspective:900px}}
        .spatial-showcase__gallery:fullscreen{height:100%;background:#fff7ea}
        .spatial-showcase__gallery:fullscreen .spatial-panel{width:min(88vw,calc(82vh * var(--panel-ratio)));max-height:82vh}
      `}</style>
    </section>
  );
}
