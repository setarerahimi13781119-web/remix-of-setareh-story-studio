import { useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

type ProjectVisual = {
  src: string;
  type?: "image" | "video";
  alt: string;
  treatment: string;
  accent: string;
  kicker: string;
  note: string;
  fit?: "cover" | "contain";
};

const visuals: Record<string, ProjectVisual> = {
  "astree-emerald-hour": { src: "https://www.dropbox.com/scl/fi/jc6om3cd7vrh3xmzatxkz/astree_campaign_final_reference_board.png?rlkey=gj7f5r44vlf1kghe90bczem33&raw=1", alt: "ASTRÉE — The Emerald Hour campaign reference board", treatment: "emerald", accent: "#087653", kicker: "THE EMERALD HOUR", note: "A cinematic fashion story shaped by emerald light, movement and atmosphere.", fit: "contain" },
  "sayeh-character-design": { src: "https://www.dropbox.com/scl/fi/xxgfqf8ji9jqbjazo79kp/file_00000000056081f4a18d01e5b1e0b733.png?rlkey=t8lyhkljeu0gtoiqcrypvm1n9&raw=1", alt: "SAYEH original character design", treatment: "lilac", accent: "#b69ae8", kicker: "CHARACTER STUDY", note: "An original character revealed through expression, proportion and detail.", fit: "contain" },
  "setare-fashion-house-film": { src: "https://www.dropbox.com/scl/fi/ekhldz7uwyjlww1o6s5eq/VID_20261118_085945_038_bsl.mp4?rlkey=51mztc574pp8rb9faplrqyxq9&raw=1", type: "video", alt: "Setare Fashion House autumn collection film", treatment: "rose", accent: "#f47eaa", kicker: "FASHION IN MOTION", note: "A moving study of silhouette, fabric and seasonal atmosphere.", fit: "cover" },
  "khaneh-shalvar": { src: "https://www.dropbox.com/scl/fi/9opb0khn2jedpgufmwtvl/copilot_image_1794860807764.png?rlkey=1rebrjfdhj9dqjbevync482ub&raw=1", alt: "Khaneh Shalvar autumn fashion campaign", treatment: "rose", accent: "#d94f91", kicker: "AUTUMN CAMPAIGN", note: "A fashion campaign direction built around texture, styling and warm seasonal tones.", fit: "contain" },
  "khaneh-mod-setareh": { src: "/assets/portfolio/khaneh_mod_setareh_slide_01.png", alt: "Khaneh Mod Setareh fashion storefront visual", treatment: "sage", accent: "#8ead83", kicker: "FASHION / BRAND WORLD", note: "A visual identity explored across a digital fashion storefront.", fit: "contain" },
  moodbean: { src: "/assets/portfolio/coffee-1.webp", alt: "Coffee Rituals visual", treatment: "olive", accent: "#e7dcc8", kicker: "COFFEE RITUALS", note: "A sensory visual story from the coffee bean to the final espresso.", fit: "cover" },
  "random-pieces": { src: "/assets/portfolio/random-1.webp", alt: "Random Pieces graphic experiment", treatment: "lilac", accent: "#9878d5", kicker: "GRAPHIC EXPERIMENTS", note: "An independent archive of color, typography and visual composition.", fit: "cover" },
  "turquoise-jewelry-set": { src: "https://www.dropbox.com/scl/fi/xu02n0326lzvadfh33fp6/final_carousel_slide_2_profile.jpg?rlkey=4pt5kfu7ajf95ni41a1une5i8&raw=1", alt: "Turquoise jewelry set on model", treatment: "sage", accent: "#547fea", kicker: "OBJECT / IMAGE-MAKING", note: "An AI-led jewelry concept developed through product and model imagery.", fit: "contain" },
  "turkish-coffee-packaging": { src: "https://www.dropbox.com/scl/fi/kvfuw5kdovtngybol6ia0/lv_0_20260919130442.jpg?rlkey=h11cbdjbe82q6ztuygi7zq91g&raw=1", alt: "Turkish coffee packaging concept", treatment: "olive", accent: "#b9ae9d", kicker: "PACKAGING SYSTEM", note: "A three-roast packaging family held together by one visual language.", fit: "contain" },
  nikmehr: { src: "/assets/portfolio/nikmehr-v2.webp", alt: "Nikmehr social content publishing visual", treatment: "emerald", accent: "#329875", kicker: "CONTENT / PUBLISHING", note: "Content coordination and publishing across social channels.", fit: "contain" },
  "stillness-wellness-spaces": { src: "/assets/portfolio/stillness-2.webp", alt: "Stillness wellness space visual", treatment: "sage", accent: "#c3d7b5", kicker: "SPACES / STILLNESS", note: "Quiet environments, natural materials and restorative atmosphere.", fit: "cover" },
  "parla-perfume-ad": { src: "https://www.dropbox.com/scl/fi/8y91i4ep19hykupkpg3tj/lv_0_20261119214004.jpg?rlkey=yfk7l4lwc8pnxis336n27rpoz&raw=1", alt: "Parla perfume campaign visual", treatment: "plum", accent: "#7553c7", kicker: "FRAGRANCE FILM", note: "A fragrance story expressed through atmosphere, texture and motion.", fit: "cover" },
};

export function CinematicShowcase() {
  const slides = useMemo(() => projects.filter((project) => visuals[project.id]), []);
  const [active, setActive] = useState(0);
  const touchStart = useRef<number | null>(null);
  const current = slides[active];
  const visual = current ? visuals[current.id] : undefined;
  if (!current || !visual) return null;

  const move = (direction: number) => setActive((index) => (index + direction + slides.length) % slides.length);
  const panelOffsets = [-2, -1, 0, 1, 2];

  return (
    <section className={`spatial-showcase spatial-showcase--${visual.treatment}`} aria-label="Selected creative projects" style={{ "--showcase-accent": visual.accent } as CSSProperties}>
      <div className="spatial-showcase__topline">
        <span>SETAREH RAHIMI <i>✳</i> CREATIVE PORTFOLIO</span>
        <span>SELECTED WORLDS / {String(slides.length).padStart(2, "0")} PROJECTS</span>
      </div>

      <div className="spatial-showcase__gallery" onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const end = event.changedTouches[0]?.clientX ?? touchStart.current;
        const delta = end - touchStart.current;
        touchStart.current = null;
        if (Math.abs(delta) > 42) move(delta < 0 ? 1 : -1);
      }}>
        <div className="spatial-showcase__ambient spatial-showcase__ambient--one" aria-hidden="true" />
        <div className="spatial-showcase__ambient spatial-showcase__ambient--two" aria-hidden="true" />
        <div className="spatial-showcase__floor" aria-hidden="true" />
        <div className="spatial-showcase__wall" aria-label="Project gallery">
          {panelOffsets.map((offset) => {
            const index = (active + offset + slides.length) % slides.length;
            const project = slides[index];
            const item = visuals[project.id];
            const selected = offset === 0;
            return (
              <button
                className={`spatial-panel ${selected ? "spatial-panel--active" : ""} spatial-panel--offset-${offset}`}
                key={`${project.id}-${offset}`}
                type="button"
                aria-label={selected ? `Open ${project.title}` : `Show ${project.title}`}
                aria-current={selected ? "true" : undefined}
                onClick={() => selected ? (window.location.href = `/work/${project.id}`) : setActive(index)}
              >
                <span className="spatial-panel__image">
                  {item.type === "video" ? (
                    <video src={item.src} muted loop playsInline autoPlay={selected} preload="metadata" />
                  ) : (
                    <img src={item.src} alt={item.alt} loading={Math.abs(offset) < 2 ? "eager" : "lazy"} />
                  )}
                </span>
                <span className="spatial-panel__shade" />
                <span className="spatial-panel__label">
                  <small>{item.kicker}</small>
                  <strong>{project.title}</strong>
                </span>
                <span className="spatial-panel__number">{String(index + 1).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>
        <div className="spatial-showcase__hint"><span>DRAG OR SWIPE TO EXPLORE</span><span>✳</span><span>SELECT A FRAME TO DISCOVER</span></div>
      </div>

      <div className="spatial-showcase__details" aria-live="polite" aria-atomic="true">
        <div>
          <p className="spatial-showcase__kicker">{visual.kicker} <span>— {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span></p>
          <h2>{current.title}</h2>
          <p>{visual.note}</p>
        </div>
        <a href={`/work/${current.id}`}>EXPLORE PROJECT <ArrowUpRight size={17} /></a>
      </div>

      <div className="spatial-showcase__controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous project"><ArrowLeft /></button>
        <div className="spatial-showcase__progress" aria-label="Project position">
          <span>{String(active + 1).padStart(2, "0")}</span><i /><span>{String(slides.length).padStart(2, "0")}</span>
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next project"><ArrowRight /></button>
      </div>

      <style>{`
        .spatial-showcase{--night:#080d18;--accent:#087653;position:relative;width:min(100%,1600px);margin:clamp(2rem,5vw,5rem) auto;padding:clamp(.8rem,2vw,1.5rem) clamp(.7rem,2.2vw,2rem) 2rem;color:#f7f4f1;isolation:isolate}
        .spatial-showcase__topline{display:flex;justify-content:space-between;gap:1rem;margin:0 auto .8rem;max-width:1450px;color:rgba(255,255,255,.62);font:600 .61rem/1.5 var(--font-mono);letter-spacing:.14em}
        .spatial-showcase__topline i{color:var(--showcase-accent);font-style:normal;padding:0 .4rem}
        .spatial-showcase__gallery{height:clamp(430px,56vw,690px);position:relative;overflow:hidden;isolation:isolate;perspective:1600px;background:radial-gradient(ellipse at 50% 43%,#1d2b3d 0,#101827 42%,#080d18 78%);touch-action:pan-y;user-select:none}
        .spatial-showcase__gallery:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,8,17,.75),transparent 25%,transparent 75%,rgba(4,8,17,.75)),linear-gradient(0deg,rgba(4,8,17,.7),transparent 32%);z-index:5;pointer-events:none}
        .spatial-showcase__ambient{position:absolute;width:34vw;height:34vw;max-width:480px;max-height:480px;border-radius:50%;filter:blur(95px);opacity:.2;pointer-events:none}
        .spatial-showcase__ambient--one{background:var(--showcase-accent);left:13%;top:10%}
        .spatial-showcase__ambient--two{background:#a66bd2;right:9%;bottom:4%;opacity:.13}
        .spatial-showcase__floor{position:absolute;left:8%;right:8%;bottom:-27%;height:48%;transform:rotateX(72deg);transform-origin:top;background:repeating-linear-gradient(90deg,transparent 0 7.8%,rgba(139,174,205,.12) 8% 8.15%),repeating-linear-gradient(0deg,transparent 0 17%,rgba(139,174,205,.1) 17.2% 17.4%);mask-image:linear-gradient(to bottom,black,transparent);opacity:.55}
        .spatial-showcase__wall{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform-style:preserve-3d}
        .spatial-panel{position:absolute;top:50%;left:50%;width:clamp(220px,32vw,470px);height:clamp(260px,37vw,535px);padding:0;border:1px solid rgba(255,255,255,.24);border-radius:5px;overflow:hidden;background:#101b2a;box-shadow:0 28px 65px rgba(0,0,0,.42),0 0 0 1px rgba(255,255,255,.04);cursor:pointer;transform-style:preserve-3d;transition:transform 850ms cubic-bezier(.2,.72,.18,1),opacity 650ms ease,filter 650ms ease,box-shadow 650ms ease;backface-visibility:hidden}
        .spatial-panel--active{z-index:4;transform:translate(-50%,-50%) translateZ(100px) scale(1.02);opacity:1;filter:none;box-shadow:0 38px 90px rgba(0,0,0,.52),0 0 55px color-mix(in srgb,var(--showcase-accent) 22%,transparent);cursor:pointer}
        .spatial-panel--offset-1{z-index:3;transform:translate(calc(-50% + 74%),-50%) rotateY(-27deg) translateZ(-70px) scale(.83);opacity:.88;filter:saturate(.8) brightness(.78)}
        .spatial-panel--offset-2{z-index:2;transform:translate(calc(-50% + 145%),-50%) rotateY(-42deg) translateZ(-190px) scale(.67);opacity:.55;filter:saturate(.65) brightness(.55)}
        .spatial-panel--offset--1{z-index:3;transform:translate(calc(-50% - 74%),-50%) rotateY(27deg) translateZ(-70px) scale(.83);opacity:.88;filter:saturate(.8) brightness(.78)}
        .spatial-panel--offset--2{z-index:2;transform:translate(calc(-50% - 145%),-50%) rotateY(42deg) translateZ(-190px) scale(.67);opacity:.55;filter:saturate(.65) brightness(.55)}
        .spatial-panel__image,.spatial-panel__image img,.spatial-panel__image video{position:absolute;inset:0;width:100%;height:100%;display:block}
        .spatial-panel__image img,.spatial-panel__image video{object-fit:cover}
        .spatial-panel__shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(3,8,15,.9),transparent 42%,rgba(3,8,15,.08));pointer-events:none}
        .spatial-panel__label{position:absolute;left:7%;right:7%;bottom:8%;display:grid;gap:.45rem;text-align:left;color:#fff;text-shadow:0 2px 16px rgba(0,0,0,.55)}
        .spatial-panel__label small{font:700 .56rem var(--font-mono);letter-spacing:.16em;color:color-mix(in srgb,var(--showcase-accent) 65%,white)}
        .spatial-panel__label strong{font:500 clamp(1.1rem,2vw,1.75rem)/1.12 var(--font-display);letter-spacing:-.025em}
        .spatial-panel__number{position:absolute;right:6%;top:5%;font:italic 1.1rem Georgia,serif;color:rgba(255,255,255,.75)}
        .spatial-showcase__hint{position:absolute;z-index:6;left:0;right:0;bottom:2.5%;display:flex;justify-content:center;gap:1rem;align-items:center;color:rgba(255,255,255,.48);font:600 .52rem var(--font-mono);letter-spacing:.14em;pointer-events:none}
        .spatial-showcase__hint span:nth-child(2){color:var(--showcase-accent)}
        .spatial-showcase__details{display:flex;align-items:end;justify-content:space-between;gap:2rem;margin:1.4rem auto 0;max-width:1450px}
        .spatial-showcase__kicker{margin:0 0 .55rem;color:var(--showcase-accent);font:700 .62rem var(--font-mono);letter-spacing:.15em}
        .spatial-showcase__kicker span{color:rgba(255,255,255,.42)}
        .spatial-showcase__details h2{margin:0;font:500 clamp(1.8rem,4vw,3.2rem)/1.05 var(--font-display);letter-spacing:-.045em}
        .spatial-showcase__details p:last-child{max-width:58ch;margin:.65rem 0 0;color:rgba(255,255,255,.62);font-size:.9rem;line-height:1.6}
        .spatial-showcase__details a{display:inline-flex;align-items:center;gap:.65rem;flex:none;padding:.85rem 0;border-bottom:1px solid var(--showcase-accent);color:#fff;text-decoration:none;font:700 .62rem var(--font-mono);letter-spacing:.12em}
        .spatial-showcase__controls{display:flex;align-items:center;justify-content:space-between;max-width:1450px;margin:1.2rem auto 0}
        .spatial-showcase__controls button{display:grid;place-items:center;width:42px;height:42px;border:1px solid rgba(255,255,255,.2);border-radius:50%;background:rgba(255,255,255,.05);color:#fff;cursor:pointer;transition:background .25s,transform .25s}
        .spatial-showcase__controls button:hover{background:var(--showcase-accent);transform:translateY(-2px)}
        .spatial-showcase__controls svg{width:17px;height:17px}
        .spatial-showcase__progress{display:flex;align-items:center;gap:.8rem;color:rgba(255,255,255,.58);font:600 .65rem var(--font-mono);letter-spacing:.1em}
        .spatial-showcase__progress i{display:block;width:clamp(90px,18vw,220px);height:1px;background:linear-gradient(90deg,var(--showcase-accent),rgba(255,255,255,.2))}
        @media(max-width:700px){
          .spatial-showcase{padding:.65rem .5rem 1rem;margin:1.3rem auto}
          .spatial-showcase__topline{font-size:.46rem;letter-spacing:.07em;margin-bottom:.6rem}
          .spatial-showcase__gallery{height:clamp(390px,112vw,500px);perspective:1050px}
          .spatial-panel{width:clamp(190px,62vw,285px);height:clamp(250px,79vw,360px)}
          .spatial-panel--active{transform:translate(-50%,-50%) translateZ(65px) scale(1)}
          .spatial-panel--offset-1{transform:translate(calc(-50% + 68%),-50%) rotateY(-31deg) translateZ(-65px) scale(.72)}
          .spatial-panel--offset--1{transform:translate(calc(-50% - 68%),-50%) rotateY(31deg) translateZ(-65px) scale(.72)}
          .spatial-panel--offset-2{transform:translate(calc(-50% + 120%),-50%) rotateY(-43deg) translateZ(-145px) scale(.58)}
          .spatial-panel--offset--2{transform:translate(calc(-50% - 120%),-50%) rotateY(43deg) translateZ(-145px) scale(.58)}
          .spatial-showcase__hint{font-size:.42rem;gap:.55rem;bottom:3%}
          .spatial-showcase__details{display:block;margin-top:1rem}
          .spatial-showcase__details h2{font-size:clamp(1.65rem,7vw,2.3rem)}
          .spatial-showcase__details p:last-child{font-size:.8rem}
          .spatial-showcase__details a{margin-top:.75rem}
          .spatial-showcase__controls{margin-top:.85rem}
          .spatial-showcase__controls button{width:36px;height:36px}
        }
        @media(prefers-reduced-motion:reduce){.spatial-panel,.spatial-showcase__controls button{transition:none!important}}
      `}</style>
    </section>
  );
}
