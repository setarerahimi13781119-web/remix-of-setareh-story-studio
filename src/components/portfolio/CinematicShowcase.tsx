import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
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
    accent: "#087653",
    kicker: "THE EMERALD HOUR",
    note: "A cinematic fashion story shaped by emerald light, movement and atmosphere.",
    fit: "contain",
  },
  "sayeh-character-design": {
    src: "https://www.dropbox.com/scl/fi/xxgfqf8ji9jqbjazo79kp/file_00000000056081f4a18d01e5b1e0b733.png?rlkey=t8lyhkljeu0gtoiqcrypvm1n9&raw=1",
    alt: "SAYEH original character design",
    treatment: "lilac",
    accent: "#b69ae8",
    kicker: "CHARACTER STUDY",
    note: "An original character revealed through expression, proportion and detail.",
    fit: "contain",
  },
  "setare-fashion-house-film": {
    src: "https://www.dropbox.com/scl/fi/ekhldz7uwyjlww1o6s5eq/VID_20261118_085945_038_bsl.mp4?rlkey=51mztc574pp8rb9faplrqyxq9&raw=1",
    type: "video",
    alt: "Setare Fashion House autumn collection film",
    treatment: "rose",
    accent: "#f47eaa",
    kicker: "FASHION IN MOTION",
    note: "A moving study of silhouette, fabric and seasonal atmosphere.",
    fit: "cover",
  },
  "khaneh-shalvar": {
    src: "https://www.dropbox.com/scl/fi/9opb0khn2jedpgufmwtvl/copilot_image_1794860807764.png?rlkey=1rebrjfdhj9dqjbevync482ub&raw=1",
    alt: "Khaneh Shalvar autumn fashion campaign",
    treatment: "rose",
    accent: "#d94f91",
    kicker: "AUTUMN CAMPAIGN",
    note: "A fashion campaign direction built around texture, styling and warm seasonal tones.",
    fit: "contain",
  },
  "khaneh-mod-setareh": {
    src: "/images/khaneh-mod-setareh-hero.svg",
    alt: "Khaneh Mod Setareh fashion storefront visual",
    treatment: "sage",
    accent: "#8ead83",
    kicker: "FASHION / BRAND WORLD",
    note: "A visual identity explored across a digital fashion storefront.",
    fit: "contain",
  },
  moodbean: {
    src: "/assets/portfolio/coffee-1.webp",
    alt: "Coffee Rituals visual",
    treatment: "olive",
    accent: "#e7dcc8",
    kicker: "COFFEE RITUALS",
    note: "A sensory visual story from the coffee bean to the final espresso.",
    fit: "cover",
  },
  "turquoise-jewelry-set": {
    src: "https://www.dropbox.com/scl/fi/xu02n0326lzvadfh33fp6/final_carousel_slide_2_profile.jpg?rlkey=4pt5kfu7ajf95ni41a1une5i8&raw=1",
    alt: "Turquoise jewelry set on model",
    treatment: "sage",
    accent: "#547fea",
    kicker: "OBJECT / IMAGE-MAKING",
    note: "An AI-led jewelry concept developed through product and model imagery.",
    fit: "contain",
  },
  "turkish-coffee-packaging": {
    src: "https://www.dropbox.com/scl/fi/kvfuw5kdovtngybol6ia0/lv_0_20260919130442.jpg?rlkey=h11cbdjbe82q6ztuygi7zq91g&raw=1",
    alt: "Turkish coffee packaging concept",
    treatment: "olive",
    accent: "#b9ae9d",
    kicker: "PACKAGING SYSTEM",
    note: "A three-roast packaging family held together by one visual language.",
    fit: "contain",
  },
  nikmehr: {
    src: "/assets/portfolio/nikmehr-v2.webp",
    alt: "Nikmehr social content publishing visual",
    treatment: "emerald",
    accent: "#329875",
    kicker: "CONTENT / PUBLISHING",
    note: "Content coordination and publishing across social channels.",
    fit: "contain",
  },
  "stillness-wellness-spaces": {
    src: "/assets/portfolio/stillness-2.webp",
    alt: "Stillness wellness space visual",
    treatment: "sage",
    accent: "#c3d7b5",
    kicker: "SPACES / STILLNESS",
    note: "Quiet environments, natural materials and restorative atmosphere.",
    fit: "cover",
  },
  "parla-perfume-ad": {
    src: "https://www.dropbox.com/scl/fi/8y91i4ep19hykupkpg3tj/lv_0_20261119214004.jpg?rlkey=yfk7l4lwc8pnxis336n27rpoz&raw=1",
    alt: "Parla perfume campaign visual",
    treatment: "plum",
    accent: "#7553c7",
    kicker: "FRAGRANCE FILM",
    note: "A fragrance story expressed through atmosphere, texture and motion.",
    fit: "cover",
  },
};

export function CinematicShowcase() {
  const slides = useMemo(
    () =>
      projects
        .filter((project) => project.id !== "nikmehr" && visuals[project.id])
        .sort(
          (a, b) =>
            portfolioProjectOrder.indexOf(a.id as (typeof portfolioProjectOrder)[number]) -
            portfolioProjectOrder.indexOf(b.id as (typeof portfolioProjectOrder)[number]),
        ),
    [],
  );
  const [active, setActive] = useState(0);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const [reducedMotion, setReducedMotion] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const wallRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{
    id: number;
    x: number;
    y: number;
    last: number;
    velocity: number;
    axis: "x" | "y";
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);
  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media) {
      setReducedMotion(false);
      return;
    }
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || hovered || slides.length < 2) return;
    const interval = window.setInterval(() => {
      setActive((index) => (index + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [hovered, paused, reducedMotion, slides.length]);

  const current = slides[active];
  const visual = current ? visuals[current.id] : undefined;
  if (!current || !visual) return null;

  const move = (direction: number) =>
    setActive((index) => (index + direction + slides.length) % slides.length);
  const panelOffsets = [-2, -1, 0, 1, 2];
  const mobile =
    typeof window !== "undefined" && (window.matchMedia?.("(max-width: 700px)").matches ?? false);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    setPaused(true);
    pointerRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      last: mobile ? event.clientY : event.clientX,
      velocity: 0,
      axis: mobile ? "y" : "x",
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const value = pointer.axis === "y" ? event.clientY - pointer.y : event.clientX - pointer.x;
    const lastValue = pointer.axis === "y" ? event.clientY : event.clientX;
    pointer.velocity = lastValue - pointer.last;
    pointer.last = lastValue;
    if (Math.abs(value) > 5) pointer.moved = true;
    if (wallRef.current) {
      wallRef.current.style.setProperty("--drag-x", pointer.axis === "x" ? `${value}px` : "0px");
      wallRef.current.style.setProperty("--drag-y", pointer.axis === "y" ? `${value}px` : "0px");
      wallRef.current.classList.toggle("is-dragging", pointer.moved);
    }
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const delta = pointer.axis === "y" ? event.clientY - pointer.y : event.clientX - pointer.x;
    const threshold = pointer.axis === "y" ? 42 : 54;
    const flicked = Math.abs(pointer.velocity) > 7;
    const shouldMove = pointer.moved && (Math.abs(delta) > threshold || flicked);
    pointerRef.current = null;
    if (wallRef.current) {
      wallRef.current.style.setProperty("--drag-x", "0px");
      wallRef.current.style.setProperty("--drag-y", "0px");
      wallRef.current.classList.remove("is-dragging");
    }
    if (shouldMove) {
      suppressClick.current = true;
      move(delta < 0 || (Math.abs(delta) < threshold && pointer.velocity < 0) ? 1 : -1);
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 120);
    }
  };

  const setRatio = (id: string, width: number, height: number) => {
    if (!width || !height) return;
    const ratio = Math.max(0.58, Math.min(1.8, width / height));
    setRatios((previous) => (previous[id] === ratio ? previous : { ...previous, [id]: ratio }));
  };

  return (
    <section
      className={`spatial-showcase spatial-showcase--${visual.treatment}`}
      aria-label="Selected creative projects"
      style={{ "--showcase-accent": visual.accent } as CSSProperties}
    >
      <div className="spatial-showcase__topline">
        <span>
          SETAREH RAHIMI <i aria-hidden="true">✳</i> CREATIVE PORTFOLIO
        </span>
        <span>SELECTED WORLDS / {String(slides.length).padStart(2, "0")} PROJECTS</span>
      </div>

      <div
        className="spatial-showcase__gallery"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="spatial-showcase__ambient spatial-showcase__ambient--one"
          aria-hidden="true"
        />
        <div
          className="spatial-showcase__ambient spatial-showcase__ambient--two"
          aria-hidden="true"
        />
        <div className="spatial-showcase__wall" ref={wallRef}>
          {panelOffsets.map((offset) => {
            const index = (active + offset + slides.length) % slides.length;
            const project = slides[index];
            if (!project) return null;
            const item = visuals[project.id];
            if (!item) return null;
            const selected = offset === 0;
            const ratio =
              ratios[project.id] ??
              (project.id === "astree-emerald-hour" ? 9 / 16 : item.type === "video" ? 0.78 : 1);
            return (
              <button
                className={`spatial-panel ${selected ? "spatial-panel--active" : ""} spatial-panel--offset-${offset}`}
                key={`${project.id}-${offset}`}
                type="button"
                style={{ "--panel-ratio": ratio, "--panel-accent": item.accent } as CSSProperties}
                aria-label={selected ? `Open ${project.title}` : `Show ${project.title}`}
                aria-current={selected ? "true" : undefined}
                onClick={() => {
                  if (suppressClick.current) return;
                  setPaused(true);
                  if (selected) window.location.href = `/work/${project.id}`;
                  else setActive(index);
                }}
              >
                <span className="spatial-panel__image">
                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      poster={item.poster}
                      muted
                      loop
                      playsInline
                      autoPlay={selected && !reducedMotion}
                      preload="metadata"
                      onLoadedMetadata={(event) =>
                        setRatio(
                          project.id,
                          event.currentTarget.videoWidth,
                          event.currentTarget.videoHeight,
                        )
                      }
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading={Math.abs(offset) < 2 ? "eager" : "lazy"}
                      draggable={false}
                      onLoad={(event) =>
                        setRatio(
                          project.id,
                          event.currentTarget.naturalWidth,
                          event.currentTarget.naturalHeight,
                        )
                      }
                    />
                  )}
                </span>
                <span className="spatial-panel__glass" aria-hidden="true" />
                <span className="spatial-panel__label">
                  <small>{item.kicker}</small>
                  <strong>{project.title}</strong>
                </span>
                <span className="spatial-panel__number">{String(index + 1).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>
        <div className="spatial-showcase__hint">
          <span>DRAG TO EXPLORE</span>
          <i aria-hidden="true">✳</i>
          <span>SELECT TO OPEN</span>
        </div>
      </div>

      <div className="spatial-showcase__details" aria-live="polite" aria-atomic="true">
        <div>
          <p className="spatial-showcase__kicker">
            {visual.kicker}{" "}
            <span>
              — {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </p>
          <h2>{current.title}</h2>
        </div>
        <a href={`/work/${current.id}`}>
          EXPLORE PROJECT <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="spatial-showcase__controls">
        <button
          type="button"
          onClick={() => {
            setPaused(true);
            move(-1);
          }}
          aria-label="Previous project"
        >
          <ArrowLeft />
        </button>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Resume automatic gallery" : "Pause automatic gallery"} disabled={reducedMotion}>
          {paused ? <Play /> : <Pause />}
        </button>
        <div className="spatial-showcase__progress" aria-label="Project position">
          <span>{String(active + 1).padStart(2, "0")}</span>
          <i />
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setPaused(true);
            move(1);
          }}
          aria-label="Next project"
        >
          <ArrowRight />
        </button>
      </div>

      <style>{`
        .spatial-showcase{position:relative;width:min(100%,1840px);margin:clamp(1.5rem,3vw,3rem) auto;padding:clamp(.35rem,1vw,1rem) clamp(.35rem,1.5vw,1.5rem) 1.5rem;color:var(--foreground,#173f35);isolation:isolate}
        .spatial-showcase__topline{display:flex;justify-content:space-between;gap:1rem;margin:0 auto .25rem;max-width:1740px;color:color-mix(in srgb,var(--foreground,#173f35) 58%,transparent);font:600 .61rem/1.5 var(--font-mono);letter-spacing:.14em}
        .spatial-showcase__topline i{color:var(--showcase-accent);font-style:normal;padding:0 .4rem}
        .spatial-showcase__gallery{height:clamp(680px,72vw,1040px);position:relative;overflow:hidden;isolation:isolate;perspective:2200px;background:radial-gradient(ellipse at 50% 72%,rgba(255,255,255,.7),transparent 42%);touch-action:pan-y;user-select:none;-webkit-user-select:none}
        .spatial-showcase__gallery:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 44%,color-mix(in srgb,var(--showcase-accent) 13%,transparent),transparent 62%);pointer-events:none}.spatial-showcase__gallery:after{content:"";position:absolute;left:12%;right:12%;bottom:3%;height:19%;border:1px solid rgba(255,255,255,.46);border-radius:50%;background:radial-gradient(ellipse at 50% 20%,rgba(255,255,255,.42),rgba(255,255,255,.04) 58%,transparent 72%);box-shadow:0 28px 55px rgba(33,48,39,.09);transform:rotateX(68deg);pointer-events:none}
        .spatial-showcase__ambient{position:absolute;width:28vw;height:28vw;max-width:480px;max-height:480px;border-radius:50%;filter:blur(100px);opacity:.09;pointer-events:none}
        .spatial-showcase__ambient--one{background:var(--showcase-accent);left:13%;top:10%}
        .spatial-showcase__ambient--two{background:var(--purple-lilac,#b69ae8);right:9%;bottom:4%;opacity:.07}
        .spatial-showcase__wall{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform-style:preserve-3d;--drag-x:0px;--drag-y:0px}
        .spatial-showcase__wall.is-dragging .spatial-panel{transition:none}
        .spatial-panel{position:absolute;top:50%;left:50%;width:min(48vw,calc(78vh * var(--panel-ratio)));height:auto;aspect-ratio:var(--panel-ratio);max-height:78vh;padding:0;border:1px solid color-mix(in srgb,var(--panel-accent) 46%,rgba(255,255,255,.9));border-radius:clamp(16px,1.7vw,28px);overflow:hidden;background:color-mix(in srgb,var(--panel-accent) 10%,rgba(255,255,255,.24));box-shadow:0 32px 95px rgba(31,53,43,.2),inset 0 0 0 1px rgba(255,255,255,.36),inset 0 0 38px rgba(255,255,255,.08);backdrop-filter:blur(10px) saturate(1.12);cursor:grab;transform-style:preserve-3d;transition:transform 900ms cubic-bezier(.16,1,.3,1),opacity 650ms ease,filter 650ms ease,box-shadow 650ms ease;backface-visibility:hidden;-webkit-tap-highlight-color:transparent}
        .spatial-panel:active{cursor:grabbing}
        .spatial-panel--active{z-index:4;transform:translate(calc(-50% + var(--drag-x)),calc(-50% + var(--drag-y))) translateZ(155px) scale(1.045);opacity:1;filter:none;box-shadow:0 30px 90px rgba(31,53,43,.17),0 0 0 1px color-mix(in srgb,var(--panel-accent) 35%,transparent),inset 0 0 30px color-mix(in srgb,var(--panel-accent) 9%,transparent)}
        .spatial-panel--offset-1{z-index:3;transform:translate(calc(-50% + 83% + var(--drag-x)),calc(-50% + var(--drag-y))) rotateY(-29deg) translateZ(-115px) scale(.82);opacity:.88;filter:saturate(.88) brightness(.93)}
        .spatial-panel--offset-2{z-index:2;transform:translate(calc(-50% + 158% + var(--drag-x)),calc(-50% + var(--drag-y))) rotateY(-43deg) translateZ(-245px) scale(.68);opacity:.58;filter:saturate(.76) brightness(.88)}
        .spatial-panel--offset--1{z-index:3;transform:translate(calc(-50% - 83% + var(--drag-x)),calc(-50% + var(--drag-y))) rotateY(29deg) translateZ(-115px) scale(.82);opacity:.88;filter:saturate(.88) brightness(.93)}
        .spatial-panel--offset--2{z-index:2;transform:translate(calc(-50% - 158% + var(--drag-x)),calc(-50% + var(--drag-y))) rotateY(43deg) translateZ(-245px) scale(.68);opacity:.58;filter:saturate(.76) brightness(.88)}
        .spatial-panel__image,.spatial-panel__image img,.spatial-panel__image video{position:absolute;inset:0;width:100%;height:100%;display:block}
        .spatial-panel__image img,.spatial-panel__image video{object-fit:contain;background:transparent}
        .spatial-panel__glass{position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(128deg,rgba(255,255,255,.22),color-mix(in srgb,var(--panel-accent) 12%,transparent) 22%,transparent 48%,rgba(255,255,255,.13) 76%,color-mix(in srgb,var(--panel-accent) 12%,transparent));box-shadow:inset 0 0 0 1px rgba(255,255,255,.34),inset 0 0 44px rgba(255,255,255,.08)}
        .spatial-panel__label{position:absolute;left:6%;right:6%;bottom:5%;display:grid;gap:.35rem;text-align:left;color:#fff;text-shadow:0 2px 16px rgba(0,0,0,.4);opacity:0;transform:translateY(8px);transition:opacity 260ms ease,transform 260ms ease}
        .spatial-panel--active .spatial-panel__label{opacity:1;transform:none}
        .spatial-panel__label:before{content:"";position:absolute;inset:-1rem -1rem -.7rem;z-index:-1;background:linear-gradient(0deg,rgba(18,44,35,.68),transparent);border-radius:0 0 14px 14px}
        .spatial-panel__label small{font:700 .56rem var(--font-mono);letter-spacing:.16em;color:color-mix(in srgb,var(--panel-accent) 65%,white)}
        .spatial-panel__label strong{font:500 clamp(1.05rem,1.8vw,1.6rem)/1.12 var(--font-display);letter-spacing:-.025em}
        .spatial-panel__number{position:absolute;right:5%;top:4%;font:italic 1rem Georgia,serif;color:color-mix(in srgb,var(--panel-accent) 55%,white);text-shadow:0 1px 10px rgba(0,0,0,.22)}
        .spatial-showcase__hint{position:absolute;z-index:6;left:0;right:0;bottom:2.5%;display:flex;justify-content:center;gap:1rem;align-items:center;color:color-mix(in srgb,var(--foreground,#173f35) 56%,transparent);font:600 .52rem var(--font-mono);letter-spacing:.14em;pointer-events:none}
        .spatial-showcase__hint i{color:var(--showcase-accent);font-style:normal}
        .spatial-showcase__details{display:flex;align-items:end;justify-content:space-between;gap:2rem;margin:.2rem auto 0;max-width:1740px}
        .spatial-showcase__kicker{margin:0 0 .55rem;color:var(--showcase-accent);font:700 .62rem var(--font-mono);letter-spacing:.15em}
        .spatial-showcase__kicker span{color:color-mix(in srgb,var(--foreground,#173f35) 46%,transparent)}
        .spatial-showcase__details h2{margin:0;color:var(--foreground,#173f35);font:500 clamp(1.8rem,4vw,3.2rem)/1.05 var(--font-display);letter-spacing:-.045em}
        .spatial-showcase__details p:last-child{max-width:58ch;margin:.65rem 0 0;color:color-mix(in srgb,var(--foreground,#173f35) 68%,transparent);font-size:.9rem;line-height:1.6}
        .spatial-showcase__details a{display:inline-flex;align-items:center;gap:.65rem;flex:none;padding:.85rem 0;border-bottom:1px solid var(--showcase-accent);color:var(--foreground,#173f35);text-decoration:none;font:700 .62rem var(--font-mono);letter-spacing:.12em}
        .spatial-showcase__controls{display:flex;align-items:center;justify-content:space-between;gap:.75rem;max-width:1740px;margin:.8rem auto 0}
        .spatial-showcase__controls button{display:grid;place-items:center;width:42px;height:42px;border:1px solid color-mix(in srgb,var(--foreground,#173f35) 22%,transparent);border-radius:50%;background:rgba(255,255,255,.24);color:var(--foreground,#173f35);cursor:pointer;transition:background .22s,transform .22s}
        .spatial-showcase__controls button:hover{background:color-mix(in srgb,var(--showcase-accent) 20%,white);transform:translateY(-2px)}
        .spatial-showcase__controls svg{width:17px;height:17px}
        .spatial-showcase__controls button:disabled{opacity:.35;cursor:not-allowed}
        .spatial-showcase__progress{display:flex;align-items:center;gap:.8rem;color:color-mix(in srgb,var(--foreground,#173f35) 58%,transparent);font:600 .65rem var(--font-mono);letter-spacing:.1em}
        .spatial-showcase__progress i{display:block;width:clamp(90px,18vw,220px);height:1px;background:linear-gradient(90deg,var(--showcase-accent),color-mix(in srgb,var(--foreground,#173f35) 20%,transparent))}
        @media(max-width:700px){
          .spatial-showcase{padding:.35rem 0 .8rem;margin:.8rem auto}
          .spatial-showcase__topline{font-size:.46rem;letter-spacing:.07em;margin:0 .6rem .25rem}
          .spatial-showcase__gallery{height:clamp(650px,170vw,850px);perspective:1450px;touch-action:none}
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
          .spatial-showcase__controls{margin:.75rem .65rem 0}
          .spatial-showcase__controls button{width:36px;height:36px}
        }
        @media(hover:hover) and (pointer:fine){.spatial-panel:not(.spatial-panel--active):hover{opacity:1;filter:none}.spatial-panel--active:hover{box-shadow:0 34px 96px rgba(31,53,43,.2),0 0 0 1px color-mix(in srgb,var(--panel-accent) 48%,transparent)}}
        @media(prefers-reduced-motion:reduce){.spatial-panel,.spatial-panel__label,.spatial-showcase__controls button{transition:none!important}}
      `}</style>
    </section>
  );
}
