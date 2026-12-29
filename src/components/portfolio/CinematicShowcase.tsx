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
    src: "/assets/portfolio/khaneh_mod_setareh_slide_01.png",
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
  "random-pieces": {
    src: "/assets/portfolio/random-1.webp",
    alt: "Random Pieces graphic experiment",
    treatment: "lilac",
    accent: "#9878d5",
    kicker: "GRAPHIC EXPERIMENTS",
    note: "An independent archive of color, typography and visual composition.",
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
  const slides = useMemo(() => projects.filter((project) => visuals[project.id]), []);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStart = useRef<number | null>(null);
  const current = slides[active];
  const visual = current ? visuals[current.id] : undefined;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(preference.matches);
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || hovered || slides.length < 2) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused, hovered, slides.length]);

  const move = (direction: number) =>
    setActive((index) => (index + direction + slides.length) % slides.length);

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--pointer-x", `${(x * 12).toFixed(1)}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${(y * 9).toFixed(1)}px`);
  };
  const resetTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--pointer-x", "0px");
    event.currentTarget.style.setProperty("--pointer-y", "0px");
  };

  if (!current || !visual) return null;
  const number = String(active + 1).padStart(2, "0");

  return (
    <section
      className={`editorial-showcase editorial-showcase--${visual.treatment}`}
      aria-label="Explore selected creative projects"
      style={{ "--showcase-accent": visual.accent } as CSSProperties}
    >
      <div className="editorial-showcase__masthead">
        <span>
          SETAREH RAHIMI <i>✳</i> CREATIVE PORTFOLIO
        </span>
        <span>SELECTED WORKS / 2026</span>
      </div>

      <div
        className="editorial-showcase__stage"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={(event) => {
          setHovered(false);
          resetTilt(event);
        }}
        onPointerMove={tilt}
        onPointerDown={() => setPaused(true)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={() => setHovered(false)}
        onTouchStart={(event) => {
          touchStart.current = event.touches[0]?.clientX ?? null;
          setPaused(true);
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const endX = event.changedTouches[0]?.clientX;
          const startX = touchStart.current;
          touchStart.current = null;
          if (typeof endX === "number" && Math.abs(endX - startX) > 48)
            move(endX < startX ? 1 : -1);
        }}
      >
        <div className="editorial-showcase__colorfield" aria-hidden="true" />
        <div className="editorial-showcase__giant-index" aria-hidden="true">
          {number}
        </div>
        <div
          className="editorial-showcase__ribbon editorial-showcase__ribbon--one"
          aria-hidden="true"
        />
        <div className="editorial-showcase__orb editorial-showcase__orb--one" aria-hidden="true" />
        <div className="editorial-showcase__orb editorial-showcase__orb--two" aria-hidden="true" />

        <div className="editorial-showcase__media" key={current.id}>
          {visual.type === "video" ? (
            <video
              src={visual.src}
              autoPlay={!reducedMotion}
              controls={reducedMotion}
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

        <div className="editorial-showcase__vertical editorial-showcase__vertical--left">
          ART DIRECTION · VISUAL DEVELOPMENT
        </div>
        <div className="editorial-showcase__vertical editorial-showcase__vertical--right">
          {visual.kicker}
        </div>
        <div className="editorial-showcase__stage-footer">
          <span>
            FIG. {number} / {String(slides.length).padStart(2, "0")}
          </span>
          <span>AN ONGOING VISUAL PRACTICE</span>
        </div>
      </div>

      <div
        className="editorial-showcase__caption"
        key={`caption-${current.id}`}
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="editorial-showcase__copy">
          <p className="editorial-showcase__kicker">{visual.kicker}</p>
          <h3>{current.title}</h3>
          <p className="editorial-showcase__note">{visual.note}</p>
        </div>
        <a href={`/work/${current.id}`} className="editorial-showcase__discover">
          <span>DISCOVER PROJECT</span>
          <ArrowUpRight size={18} aria-hidden="true" />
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
              onClick={() => {
                setActive(index);
                setPaused(true);
              }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <div className="editorial-showcase__actions">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => {
              move(-1);
              setPaused(true);
            }}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            aria-label={paused ? "Resume automatic showcase" : "Pause automatic showcase"}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => {
              move(1);
              setPaused(true);
            }}
          >
            <ArrowRight />
          </button>
        </div>
      </div>

      <style>{`
        .editorial-showcase{--ink:#193f31;--paper:#f6f1e9;position:relative;isolation:isolate;width:min(100%,1600px);margin:clamp(2rem,5vw,5rem) auto;padding:clamp(.8rem,2vw,1.6rem) clamp(.7rem,2.2vw,2rem) 1.5rem;color:var(--ink);overflow:hidden}
        .editorial-showcase__masthead{display:flex;justify-content:space-between;gap:1rem;max-width:1440px;margin:0 auto .8rem;padding:0 .2rem;color:color-mix(in srgb,var(--ink) 70%,transparent);font:600 .61rem/1.4 var(--font-mono);letter-spacing:.15em}
        .editorial-showcase__masthead i{padding:0 .45rem;color:var(--showcase-accent);font-style:normal}
        .editorial-showcase__stage{position:relative;display:grid;place-items:center;min-height:clamp(480px,65vw,790px);overflow:hidden;isolation:isolate;perspective:1400px;background:var(--paper);--pointer-x:0px;--pointer-y:0px}
        .editorial-showcase--emerald .editorial-showcase__stage{background:radial-gradient(ellipse at 52% 50%,#d1e4d7 0,#e7eee6 43%,#f0eee6 100%)}
        .editorial-showcase--rose .editorial-showcase__stage{background:radial-gradient(ellipse at 52% 50%,#f0d7dc 0,#f5e9e7 48%,#f1eee7 100%)}
        .editorial-showcase--lilac .editorial-showcase__stage,.editorial-showcase--plum .editorial-showcase__stage{background:radial-gradient(ellipse at 52% 50%,#e4d9ef 0,#f0eaf2 48%,#f4eee8 100%)}
        .editorial-showcase--sage .editorial-showcase__stage{background:radial-gradient(ellipse at 52% 50%,#d9e8df 0,#eaf0e9 48%,#f4eee8 100%)}
        .editorial-showcase--olive .editorial-showcase__stage{background:radial-gradient(ellipse at 52% 50%,#e8dfc7 0,#f0ecdf 48%,#f5eee7 100%)}
        .editorial-showcase__colorfield{position:absolute;inset:10% 18%;z-index:-1;border-radius:48% 52% 58% 42%;background:radial-gradient(ellipse,color-mix(in srgb,var(--showcase-accent) 32%,transparent),transparent 68%);filter:blur(35px);opacity:.85}
        .editorial-showcase__giant-index{position:absolute;z-index:0;left:4%;top:3%;font:italic 500 clamp(8rem,25vw,24rem)/.8 Georgia,serif;letter-spacing:-.12em;color:color-mix(in srgb,var(--showcase-accent) 18%,transparent);user-select:none;pointer-events:none}
        .editorial-showcase__media{position:relative;z-index:2;display:grid;place-items:center;width:min(86%,1160px);height:clamp(390px,58vw,700px);transform:translate3d(var(--pointer-x),var(--pointer-y),0);transition:transform 700ms cubic-bezier(.2,.8,.2,1);animation:showcase-arrive 900ms cubic-bezier(.18,.75,.2,1) both}
        .editorial-showcase__media img,.editorial-showcase__media video{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 28px 34px rgba(35,47,38,.18))}
        .editorial-showcase__media img{object-fit:${visual.fit ?? "contain"}}
        .editorial-showcase__ribbon{position:absolute;z-index:1;pointer-events:none;border:clamp(8px,1.2vw,17px) solid color-mix(in srgb,var(--showcase-accent) 58%,white);border-radius:50%;filter:drop-shadow(0 18px 22px rgba(40,54,45,.12));opacity:.8}
        .editorial-showcase__ribbon--one{width:clamp(180px,30vw,420px);height:clamp(110px,17vw,235px);right:-5%;top:9%;transform:rotate(-28deg);border-left-color:transparent;border-bottom-color:color-mix(in srgb,var(--showcase-accent) 28%,white)}
        .editorial-showcase__orb{position:absolute;z-index:3;aspect-ratio:1;border:1px solid rgba(255,255,255,.9);border-radius:50%;pointer-events:none;background:radial-gradient(circle at 27% 19%,#fff 0 4%,rgba(255,255,255,.8) 9%,transparent 26%),radial-gradient(circle at 36% 34%,#fff,var(--showcase-accent) 43%,color-mix(in srgb,var(--showcase-accent) 55%,#263d32) 88%);box-shadow:inset -12px -15px 24px rgba(16,43,33,.16),inset 7px 7px 15px rgba(255,255,255,.8),0 18px 32px rgba(28,55,43,.16)}
        .editorial-showcase__orb--one{width:clamp(42px,6.5vw,88px);top:13%;left:13%;animation:showcase-float-a 9s ease-in-out infinite}
        .editorial-showcase__orb--two{width:clamp(26px,4vw,55px);right:13%;top:27%;animation:showcase-float-b 11s ease-in-out infinite}
        .editorial-showcase__vertical{position:absolute;z-index:4;color:color-mix(in srgb,var(--ink) 65%,transparent);font:600 .55rem/1.5 var(--font-mono);letter-spacing:.18em;writing-mode:vertical-rl}
        .editorial-showcase__vertical--left{left:2.2%;bottom:10%;transform:rotate(180deg)}
        .editorial-showcase__vertical--right{right:2.2%;top:9%}
        .editorial-showcase__stage-footer{position:absolute;z-index:4;left:3%;right:3%;bottom:2.5%;display:flex;justify-content:space-between;color:color-mix(in srgb,var(--ink) 58%,transparent);font:600 .55rem var(--font-mono);letter-spacing:.14em}
        .editorial-showcase__caption{display:flex;justify-content:space-between;align-items:end;gap:2rem;max-width:1440px;margin:1.55rem auto 0;padding:0 .2rem;animation:showcase-copy-in 500ms ease both}
        .editorial-showcase__kicker{margin:0 0 .55rem;color:var(--showcase-accent);font:700 .65rem/1.2 var(--font-mono);letter-spacing:.18em}
        .editorial-showcase__caption h3{margin:0;font:500 clamp(1.8rem,4vw,3.35rem)/1.04 var(--font-display);letter-spacing:-.045em}
        .editorial-showcase__note{max-width:58ch;margin:.7rem 0 0;color:var(--muted-foreground);font-size:.9rem;line-height:1.6}
        .editorial-showcase__discover{display:inline-flex;align-items:center;gap:.7rem;flex:none;padding:.9rem 0;border-bottom:1px solid var(--showcase-accent);color:var(--ink);font:700 .65rem/1 var(--font-mono);letter-spacing:.13em;text-decoration:none;transition:gap .25s ease}
        .editorial-showcase__discover:hover{gap:1.1rem}
        .editorial-showcase__controls{display:flex;justify-content:space-between;align-items:center;gap:1rem;max-width:1440px;margin:1.35rem auto 0}
        .editorial-showcase__progress{display:flex;gap:.35rem;align-items:center;flex-wrap:wrap}
        .editorial-showcase__progress button{min-width:31px;padding:.45rem .25rem;border:0;border-bottom:1px solid color-mix(in srgb,var(--ink) 22%,transparent);background:transparent;color:color-mix(in srgb,var(--ink) 45%,transparent);font:600 .62rem var(--font-mono);cursor:pointer;transition:all .25s}
        .editorial-showcase__progress button[aria-current=true]{min-width:49px;border-color:var(--showcase-accent);color:var(--ink)}
        .editorial-showcase__actions{display:flex;gap:.4rem}
        .editorial-showcase__actions button{display:grid;place-items:center;width:39px;height:39px;border:1px solid color-mix(in srgb,var(--ink) 20%,transparent);border-radius:50%;background:rgba(255,255,255,.5);color:var(--ink);cursor:pointer;transition:transform .25s,background .25s}
        .editorial-showcase__actions button:hover{transform:translateY(-2px);background:var(--ink);color:#fff}
        .editorial-showcase__actions svg{width:15px;height:15px}
        @keyframes showcase-float-a{0%,100%{translate:0 0;scale:1}50%{translate:16px -22px;scale:1.08}}
        @keyframes showcase-float-b{0%,100%{translate:0 0}50%{translate:-18px 20px}}
        @keyframes showcase-float-c{0%,100%{translate:0 0;scale:1}50%{translate:-10px -17px;scale:.94}}
        @keyframes showcase-arrive{from{opacity:0;translate:0 24px;scale:.97;filter:blur(6px)}to{opacity:1;translate:0 0;scale:1;filter:blur(0)}}
        @keyframes showcase-copy-in{from{opacity:0;translate:0 9px}to{opacity:1;translate:0 0}}
        @media(max-width:640px){
          .editorial-showcase{padding:.7rem .55rem 1rem;margin:1.5rem auto}
          .editorial-showcase__masthead{font-size:.48rem;letter-spacing:.09em;margin-bottom:.55rem}
          .editorial-showcase__stage{min-height:clamp(390px,112vw,510px)}
          .editorial-showcase__media{width:94%;height:clamp(320px,94vw,440px)}
          .editorial-showcase__giant-index{font-size:clamp(7rem,32vw,12rem);left:2%;top:5%}
          .editorial-showcase__ribbon--one{right:-22%;top:9%}
          .editorial-showcase__orb--one{left:7%;top:12%;width:43px}
          .editorial-showcase__orb--two{right:6%;top:25%;width:28px}
          .editorial-showcase__vertical{font-size:.43rem}
          .editorial-showcase__vertical--left{left:1.4%}
          .editorial-showcase__vertical--right{right:1.4%}
          .editorial-showcase__stage-footer{font-size:.43rem;letter-spacing:.08em;bottom:2%}
          .editorial-showcase__caption{display:block;margin-top:1.1rem}
          .editorial-showcase__caption h3{font-size:clamp(1.7rem,8vw,2.35rem)}
          .editorial-showcase__note{font-size:.82rem}
          .editorial-showcase__discover{margin-top:.9rem}
          .editorial-showcase__controls{margin-top:1rem}
          .editorial-showcase__progress{gap:.1rem;max-width:75%}
          .editorial-showcase__progress button{min-width:22px;font-size:.53rem}
          .editorial-showcase__progress button[aria-current=true]{min-width:32px}
          .editorial-showcase__actions{gap:.25rem}
          .editorial-showcase__actions button{width:34px;height:34px}
        }
        @media(prefers-reduced-motion:reduce){.editorial-showcase__media,.editorial-showcase__orb,.editorial-showcase__colorfield{animation:none!important;transition:none!important}}
      `}</style>
    </section>
  );
}
