import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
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
  "astree-emerald-hour": {
    src: "https://www.dropbox.com/scl/fi/jc6om3cd7vrh3xmzatxkz/astree_campaign_final_reference_board.png?rlkey=gj7f5r44vlf1kghe90bczem33&raw=1",
    alt: "ASTRÉE — The Emerald Hour campaign reference board",
    treatment: "emerald",
    accent: "#79d5a5",
    kicker: "THE EMERALD HOUR",
    note: "A cinematic fashion story shaped by emerald light, movement and atmosphere.",
    fit: "contain",
  },
  "sayeh-character-design": {
    src: "https://www.dropbox.com/scl/fi/xxgfqf8ji9jqbjazo79kp/file_00000000056081f4a18d01e5b1e0b733.png?rlkey=t8lyhkljeu0gtoiqcrypvm1n9&raw=1",
    alt: "SAYEH original character design",
    treatment: "lilac",
    accent: "#b99be8",
    kicker: "CHARACTER STUDY",
    note: "An original character revealed through expression, proportion and detail.",
    fit: "contain",
  },
  "setare-fashion-house-film": {
    src: "https://www.dropbox.com/scl/fi/ekhldz7uwyjlww1o6s5eq/VID_20261118_085945_038_bsl.mp4?rlkey=51mztc574pp8rb9faplrqyxq9&raw=1",
    type: "video",
    alt: "Setare Fashion House autumn collection film",
    treatment: "rose",
    accent: "#e98bb3",
    kicker: "FASHION IN MOTION",
    note: "A moving study of silhouette, fabric and seasonal atmosphere.",
    fit: "contain",
  },
  "khaneh-shalvar": {
    src: "https://www.dropbox.com/scl/fi/9opb0khn2jedpgufmwtvl/copilot_image_1794860807764.png?rlkey=1rebrjfdhj9dqjbevync482ub&raw=1",
    alt: "Khaneh Shalvar autumn fashion campaign",
    treatment: "rose",
    accent: "#ed9ab7",
    kicker: "AUTUMN CAMPAIGN",
    note: "A fashion campaign direction built around texture, styling and warm seasonal tones.",
    fit: "contain",
  },
  "khaneh-mod-setareh": {
    src: "/assets/portfolio/khaneh_mod_setareh_slide_01.png",
    alt: "Khaneh Mod Setareh fashion storefront visual",
    treatment: "sage",
    accent: "#8fc9a9",
    kicker: "FASHION / BRAND WORLD",
    note: "A visual identity explored across a digital fashion storefront.",
    fit: "contain",
  },
  moodbean: {
    src: "/assets/portfolio/coffee-1.webp",
    alt: "Coffee Rituals visual",
    treatment: "olive",
    accent: "#d5b77c",
    kicker: "COFFEE RITUALS",
    note: "A sensory visual story from the coffee bean to the final espresso.",
    fit: "cover",
  },
  "random-pieces": {
    src: "/assets/portfolio/random-1.webp",
    alt: "Random Pieces graphic experiment",
    treatment: "lilac",
    accent: "#c5a0df",
    kicker: "GRAPHIC EXPERIMENTS",
    note: "An independent archive of color, typography and visual composition.",
    fit: "cover",
  },
  "turquoise-jewelry-set": {
    src: "https://www.dropbox.com/scl/fi/xu02n0326lzvadfh33fp6/final_carousel_slide_2_profile.jpg?rlkey=4pt5kfu7ajf95ni41a1une5i8&raw=1",
    alt: "Turquoise jewelry set on model",
    treatment: "sage",
    accent: "#70cfc5",
    kicker: "OBJECT / IMAGE-MAKING",
    note: "An AI-led jewelry concept developed through product and model imagery.",
    fit: "contain",
  },
  "turkish-coffee-packaging": {
    src: "https://www.dropbox.com/scl/fi/kvfuw5kdovtngybol6ia0/lv_0_20260919130442.jpg?rlkey=h11cbdjbe82q6ztuygi7zq91g&raw=1",
    alt: "Turkish coffee packaging concept",
    treatment: "olive",
    accent: "#d9bd86",
    kicker: "PACKAGING SYSTEM",
    note: "A three-roast packaging family held together by one visual language.",
    fit: "contain",
  },
  nikmehr: {
    src: "/assets/portfolio/nikmehr-v2.webp",
    alt: "Nikmehr social content publishing visual",
    treatment: "emerald",
    accent: "#8bcda9",
    kicker: "CONTENT / PUBLISHING",
    note: "Content coordination and publishing across social channels.",
    fit: "contain",
  },
  "stillness-wellness-spaces": {
    src: "/assets/portfolio/stillness-2.webp",
    alt: "Stillness wellness space visual",
    treatment: "sage",
    accent: "#a8cfb4",
    kicker: "SPACES / STILLNESS",
    note: "Quiet environments, natural materials and restorative atmosphere.",
    fit: "cover",
  },
  "parla-perfume-ad": {
    src: "https://www.dropbox.com/scl/fi/8y91i4ep19hykupkpg3tj/lv_0_20261119214004.jpg?rlkey=yfk7l4lwc8pnxis336n27rpoz&raw=1",
    alt: "Parla perfume campaign visual",
    treatment: "plum",
    accent: "#c6a0d8",
    kicker: "FRAGRANCE FILM",
    note: "A fragrance story expressed through atmosphere, texture and motion.",
    fit: "contain",
  },
};

export function CinematicShowcase() {
  const slides = useMemo(() => projects.filter((project) => visuals[project.id]), []);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const touchStart = useRef<number | null>(null);
  const current = slides[active];
  const visual = current ? visuals[current.id] : undefined;

  useEffect(() => {
    if (paused || hovered || slides.length < 2) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused, hovered, slides.length]);

  const move = (direction: number) => {
    setActive((index) => (index + direction + slides.length) % slides.length);
  };

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${(-y * 3.5).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x * 4.5).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--pointer-x", `${(x * 18).toFixed(1)}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${(y * 14).toFixed(1)}px`);
  };

  const resetTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
    event.currentTarget.style.setProperty("--pointer-x", "0px");
    event.currentTarget.style.setProperty("--pointer-y", "0px");
  };

  if (!current || !visual) return null;

  return (
    <section
      className={`editorial-showcase editorial-showcase--${visual.treatment}`}
      aria-label="Explore selected creative projects"
      style={{ "--showcase-accent": visual.accent } as CSSProperties}
    >
      <div className="editorial-showcase__topline">
        <p>SELECTED WORLDS / CREATIVE INDEX</p>
        <span>{String(active + 1).padStart(2, "0")} — {String(slides.length).padStart(2, "0")}</span>
      </div>
      <div
        className="editorial-showcase__stage"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={(event) => { setHovered(false); resetTilt(event); }}
        onPointerMove={tilt}
        onPointerDown={() => setPaused(true)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={() => setHovered(false)}
        onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; setPaused(true); }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const endX = event.changedTouches[0]?.clientX;
          const startX = touchStart.current;
          touchStart.current = null;
          if (typeof endX === "number" && Math.abs(endX - startX) > 48) move(endX < startX ? 1 : -1);
        }}
      >
        <div className="editorial-showcase__backdrop" aria-hidden="true" />
        <div className="editorial-showcase__orbit editorial-showcase__orbit--a" aria-hidden="true" />
        <div className="editorial-showcase__orbit editorial-showcase__orbit--b" aria-hidden="true" />
        <div className="editorial-showcase__orbit editorial-showcase__orbit--c" aria-hidden="true" />
        <div className="editorial-showcase__media" key={current.id}>
          {visual.type === "video" ? (
            <video
              src={visual.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={visual.alt}
            />
          ) : (
            <img src={visual.src} alt={visual.alt} loading={active === 0 ? "eager" : "lazy"} />
          )}
        </div>
        <div className="editorial-showcase__side-note editorial-showcase__side-note--left" aria-hidden="true">
          VISUAL DEVELOPMENT<br />ART DIRECTION
        </div>
        <div className="editorial-showcase__side-note editorial-showcase__side-note--right" aria-hidden="true">
          {visual.kicker}
        </div>
      </div>
      <div className="editorial-showcase__caption" key={`caption-${current.id}`}>
        <div>
          <p className="editorial-showcase__kicker">{visual.kicker}</p>
          <h3>{current.title}</h3>
          <p className="editorial-showcase__note">{visual.note}</p>
        </div>
        <a href={`/work/${current.id}`} className="editorial-showcase__discover">
          EXPLORE PROJECT <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="editorial-showcase__controls">
        <div className="editorial-showcase__progress" role="group" aria-label="Choose a project">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show ${slide.title}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => { setActive(index); setPaused(true); }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <div className="editorial-showcase__actions">
          <button type="button" aria-label="Previous project" onClick={() => { move(-1); setPaused(true); }}><ArrowLeft /></button>
          <button type="button" aria-label={paused ? "Resume automatic showcase" : "Pause automatic showcase"} onClick={() => setPaused((value) => !value)}>{paused ? <Play /> : <Pause />}</button>
          <button type="button" aria-label="Next project" onClick={() => { move(1); setPaused(true); }}><ArrowRight /></button>
        </div>
      </div>
      <style>{`
        .editorial-showcase{--ink:#193f31;position:relative;isolation:isolate;margin:clamp(2rem,6vw,5.5rem) auto;padding:clamp(1rem,2.4vw,2rem) clamp(.75rem,2vw,1.5rem) 1.4rem;max-width:1440px;color:var(--ink);overflow:hidden}
        .editorial-showcase__topline{display:flex;justify-content:space-between;align-items:center;margin:0 auto 1rem;max-width:1280px;color:color-mix(in srgb,var(--ink) 68%,transparent);font:600 .64rem/1.3 var(--font-mono);letter-spacing:.17em}
        .editorial-showcase__stage{position:relative;display:grid;place-items:center;min-height:clamp(410px,58vw,700px);overflow:hidden;isolation:isolate;perspective:1200px;--tilt-x:0deg;--tilt-y:0deg;--pointer-x:0px;--pointer-y:0px;background:radial-gradient(ellipse at 50% 46%,color-mix(in srgb,var(--showcase-accent) 24%,transparent),transparent 54%),linear-gradient(135deg,#f8f4ed 0%,#f1eee8 52%,#e9eee7 100%)}
        .editorial-showcase--lilac .editorial-showcase__stage{background:linear-gradient(135deg,#f5f0f8,#ece8f3 55%,#f4edf1)}
        .editorial-showcase--rose .editorial-showcase__stage{background:linear-gradient(135deg,#f7f0ed,#f2e7e9 55%,#eee9e4)}
        .editorial-showcase--emerald .editorial-showcase__stage{background:linear-gradient(135deg,#e9f0e9,#e4eee8 55%,#f1eee5)}
        .editorial-showcase--olive .editorial-showcase__stage{background:linear-gradient(135deg,#f3f0e5,#ebe9dc 55%,#f4eee5)}
        .editorial-showcase__backdrop{position:absolute;inset:8% 12%;z-index:-1;border-radius:50%;background:radial-gradient(ellipse,color-mix(in srgb,var(--showcase-accent) 23%,transparent),transparent 68%);filter:blur(42px);animation:editorial-breathe 8s ease-in-out infinite alternate}
        .editorial-showcase__media{position:relative;z-index:2;display:grid;place-items:center;width:min(70%,850px);height:clamp(320px,49vw,610px);transform:translate3d(var(--pointer-x),var(--pointer-y),0) rotateX(var(--tilt-x)) rotateY(var(--tilt-y));transition:transform 700ms cubic-bezier(.2,.8,.2,1);animation:editorial-enter 850ms cubic-bezier(.18,.75,.2,1) both}
        .editorial-showcase__media img,.editorial-showcase__media video{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 26px 34px rgba(37,44,35,.18));}
        .editorial-showcase__media img{object-fit:contain}
        .editorial-showcase__orbit{position:absolute;z-index:3;width:clamp(28px,5vw,66px);aspect-ratio:1;border:1px solid rgba(255,255,255,.82);border-radius:50%;background:radial-gradient(circle at 27% 20%,#fff 0 5%,rgba(255,255,255,.55) 13%,transparent 31%),radial-gradient(circle at 35% 32%,#fff,var(--showcase-accent) 48%,color-mix(in srgb,var(--showcase-accent) 55%,#253e34) 86%);box-shadow:inset -8px -10px 18px rgba(15,48,37,.13),inset 5px 5px 12px rgba(255,255,255,.66),0 12px 24px rgba(28,55,43,.12);pointer-events:none}
        .editorial-showcase__orbit--a{top:13%;left:13%;animation:editorial-orbit-a 9s ease-in-out infinite}
        .editorial-showcase__orbit--b{right:12%;top:18%;width:clamp(20px,3.3vw,44px);animation:editorial-orbit-b 11s ease-in-out infinite}
        .editorial-showcase__orbit--c{bottom:13%;left:19%;width:clamp(17px,2.8vw,36px);animation:editorial-orbit-c 8s ease-in-out infinite}
        .editorial-showcase__side-note{position:absolute;z-index:4;color:color-mix(in srgb,var(--ink) 62%,transparent);font:600 .58rem/1.7 var(--font-mono);letter-spacing:.16em}
        .editorial-showcase__side-note--left{left:2.5%;bottom:8%;writing-mode:vertical-rl;transform:rotate(180deg)}
        .editorial-showcase__side-note--right{right:2.5%;top:8%;writing-mode:vertical-rl}
        .editorial-showcase__caption{display:flex;justify-content:space-between;align-items:end;gap:2rem;max-width:1280px;margin:1.6rem auto 0;padding:0 .2rem;animation:editorial-copy-in 500ms ease both}
        .editorial-showcase__kicker{margin:0 0 .55rem;color:var(--showcase-accent);font:700 .65rem/1.2 var(--font-mono);letter-spacing:.18em}
        .editorial-showcase__caption h3{margin:0;font:500 clamp(1.7rem,3.8vw,3rem)/1.08 var(--font-display);letter-spacing:-.04em}
        .editorial-showcase__note{max-width:54ch;margin:.7rem 0 0;color:var(--muted-foreground);font-size:.88rem;line-height:1.6}
        .editorial-showcase__discover{display:inline-flex;align-items:center;gap:.6rem;flex:none;padding:.75rem 0;border-bottom:1px solid var(--showcase-accent);color:var(--ink);font:700 .66rem/1 var(--font-mono);letter-spacing:.13em;text-decoration:none;transition:gap .25s ease}
        .editorial-showcase__discover:hover{gap:1rem}
        .editorial-showcase__controls{display:flex;justify-content:space-between;align-items:center;gap:1rem;max-width:1280px;margin:1.4rem auto 0}
        .editorial-showcase__progress{display:flex;gap:.35rem;align-items:center;flex-wrap:wrap}
        .editorial-showcase__progress button{min-width:30px;padding:.4rem .25rem;border:0;border-bottom:1px solid color-mix(in srgb,var(--ink) 22%,transparent);background:transparent;color:color-mix(in srgb,var(--ink) 45%,transparent);font:600 .62rem var(--font-mono);cursor:pointer;transition:all .25s}
        .editorial-showcase__progress button[aria-current=true]{min-width:48px;border-color:var(--showcase-accent);color:var(--ink)}
        .editorial-showcase__actions{display:flex;gap:.4rem}
        .editorial-showcase__actions button{display:grid;place-items:center;width:38px;height:38px;border:1px solid color-mix(in srgb,var(--ink) 20%,transparent);border-radius:50%;background:rgba(255,255,255,.48);color:var(--ink);cursor:pointer;transition:transform .25s,background .25s}
        .editorial-showcase__actions button:hover{transform:translateY(-2px);background:var(--ink);color:#fff}
        .editorial-showcase__actions svg{width:15px;height:15px}
        @keyframes editorial-breathe{from{transform:scale(.88);opacity:.5}to{transform:scale(1.08);opacity:.9}}
        @keyframes editorial-orbit-a{0%,100%{translate:0 0;scale:1}50%{translate:15px -22px;scale:1.08}}
        @keyframes editorial-orbit-b{0%,100%{translate:0 0}50%{translate:-18px 19px}}
        @keyframes editorial-orbit-c{0%,100%{translate:0 0;scale:1}50%{translate:-9px -18px;scale:.94}}
        @keyframes editorial-enter{from{opacity:0;transform:translate3d(0,24px,-50px) scale(.96);filter:blur(5px)}to{opacity:1;transform:translate3d(0,0,0) scale(1);filter:blur(0)}}
        @keyframes editorial-copy-in{from{opacity:0;translate:0 8px}to{opacity:1;translate:0 0}}
        @media(max-width:640px){.editorial-showcase__stage{min-height:clamp(330px,100vw,470px)}.editorial-showcase__media{width:84%;height:clamp(280px,82vw,410px)}.editorial-showcase__caption{display:block;margin-top:1.15rem}.editorial-showcase__discover{margin-top:1rem}.editorial-showcase__side-note{font-size:.48rem}.editorial-showcase__side-note--left{left:1.5%}.editorial-showcase__side-note--right{right:1.5%}.editorial-showcase__controls{margin-top:1rem}.editorial-showcase__progress{gap:.15rem}.editorial-showcase__progress button{min-width:23px;font-size:.55rem}}
        @media(prefers-reduced-motion:reduce){.editorial-showcase__media,.editorial-showcase__orbit,.editorial-showcase__backdrop{animation:none!important;transition:none!important}}
      `}</style>
    </section>
  );
}
