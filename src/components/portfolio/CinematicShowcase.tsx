import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { projects } from "@/data/portfolio";

const visualWorlds: Record<string, { image?: string; tone: string; accent: string; world: string }> = {
  "astree-emerald-hour": { image: "https://www.dropbox.com/scl/fi/jc6om3cd7vrh3xmzatxkz/astree_campaign_final_reference_board.png?rlkey=gj7f5r44vlf1kghe90bczem33&raw=1", tone: "emerald", accent: "#f18ab6", world: "THE EMERALD HOUR" },
  "sayeh-character-design": { image: "https://www.dropbox.com/scl/fi/xxgfqf8ji9jqbjazo79kp/file_00000000056081f4a18d01e5b1e0b733.png?rlkey=t8lyhkljeu0gtoiqcrypvm1n9&raw=1", tone: "lilac", accent: "#ad91ed", world: "CHARACTER STUDY" },
  "khaneh-shalvar": { image: "https://www.dropbox.com/scl/fi/9opb0khn2jedpgufmwtvl/copilot_image_1794860807764.png?rlkey=1rebrjfdhj9dqjbevync482ub&raw=1", tone: "rose", accent: "#f078a8", world: "AUTUMN CAMPAIGN" },
  "khaneh-mod-setareh": { image: "https://www.dropbox.com/scl/fi/cv8n8v95qob28spz7hw9s/file_000000001e08820aba357c22c6315627.png?rlkey=yaf88ili4km1o2vpxi6usg52h&raw=1", tone: "sage", accent: "#76c99c", world: "FASHION / BRAND WORLD" },
  "parla-perfume-ad": { image: "https://www.dropbox.com/scl/fi/8y91i4ep19hykupkpg3tj/lv_0_20261119214004.jpg?rlkey=yfk7l4lwc8pnxis336n27rpoz&raw=1", tone: "plum", accent: "#c28be5", world: "FRAGRANCE FILM" },
  "turquoise-jewelry-set": { image: "https://www.dropbox.com/scl/fi/xu02n0326lzvadfh33fp6/final_carousel_slide_2_profile.jpg?rlkey=4pt5kfu7ajf95ni41a1une5i8&raw=1", tone: "sage", accent: "#76c99c", world: "OBJECT / IMAGE-MAKING" },
  "turkish-coffee-packaging": { image: "https://www.dropbox.com/scl/fi/kvfuw5kdovtngybol6ia0/lv_0_20260919130442.jpg?rlkey=h11cbdjbe82q6ztuygi7zq91g&raw=1", tone: "olive", accent: "#9bcb70", world: "PACKAGING SYSTEM" },
  "setare-fashion-house-film": { image: "https://www.dropbox.com/scl/fi/ekhldz7uwyjlww1o6s5eq/VID_20261118_085945_038_bsl.mp4?rlkey=51mztc574pp8rb9faplrqyxq9&raw=1", tone: "rose", accent: "#f078a8", world: "FASHION IN MOTION" },
  moodbean: { tone: "olive", accent: "#9bcb70", world: "COFFEE RITUALS" },
  "random-pieces": { tone: "lilac", accent: "#ad91ed", world: "GRAPHIC EXPERIMENTS" },
  nikmehr: { image: "/assets/portfolio/nikmehr-v2.webp", tone: "emerald", accent: "#f18ab6", world: "CONTENT / PUBLISHING" },
  "stillness-wellness-spaces": { image: "/assets/portfolio/stillness-2.webp", tone: "sage", accent: "#76c99c", world: "SPACES / STILLNESS" },
};

const tones: Record<string, string> = {
  emerald: "linear-gradient(128deg,#073f2e 0%,#087e59 42%,#63c98e 76%,#d7f0c4 100%)",
  sage: "linear-gradient(128deg,#276b4a 0%,#70c99a 48%,#d4efcf 100%)",
  olive: "linear-gradient(128deg,#355b2e 0%,#91bd55 52%,#f0e7b5 100%)",
  rose: "linear-gradient(128deg,#7b3155 0%,#ed78a5 54%,#ffd6e5 100%)",
  plum: "linear-gradient(128deg,#4c315f 0%,#a77bd5 54%,#efdafa 100%)",
  lilac: "linear-gradient(128deg,#514078 0%,#a78be9 52%,#e9dcff 100%)",
};

const styles = `
.cinema-showcase{--ink:#f8f2e8;position:relative;margin-block:clamp(1.5rem,4vw,3.5rem);perspective:1400px;isolation:isolate}
.cinema-showcase__topline,.cinema-showcase__controls{display:flex;align-items:center;justify-content:space-between;gap:1rem}
.cinema-showcase__topline{margin-bottom:.9rem;color:var(--muted-foreground);font:600 .62rem/1.2 var(--font-mono);letter-spacing:.16em}
.cinema-showcase__topline i{padding-inline:.35rem;color:#b67b91;font-style:normal}
.cinema-window{position:relative;min-height:clamp(410px,55vw,660px);overflow:visible;border-radius:28px;transform-style:preserve-3d;isolation:isolate;outline:none}
.cinema-window__backplate{position:absolute;inset:18px -10px -18px 10px;border-radius:30px;background:linear-gradient(145deg,#172e25,#070f0c);box-shadow:0 28px 55px #101c1740;transform:translateZ(-42px) rotateX(1deg)}
.cinema-window__bezel{position:absolute;inset:0;padding:13px;border-radius:28px;background:linear-gradient(145deg,#f6ead7 0%,#8c8a6c 9%,#142a21 24%,#07120e 78%,#b1a58d 100%);box-shadow:0 2px 0 #fff9,0 16px 30px #17271f35,0 38px 70px #17271f30;transform:translateZ(12px);transform-style:preserve-3d}
.cinema-window__scene{position:relative;height:100%;min-height:inherit;overflow:hidden;border-radius:18px;background:#172b22;transform:translateZ(14px);transform-style:preserve-3d;animation:cinema-scene-in 900ms cubic-bezier(.18,.75,.2,1) both}
.cinema-window__scene::before,.cinema-window__scene::after{content:"";position:absolute;z-index:2;pointer-events:none;mix-blend-mode:screen;opacity:.72;filter:drop-shadow(0 18px 22px #071b1640)}
.cinema-window__scene::before{width:clamp(110px,19vw,250px);height:clamp(110px,19vw,250px);right:7%;top:8%;border:clamp(14px,2.4vw,30px) solid #a88aef;border-radius:48% 52% 58% 42%;transform:translateZ(32px) rotate(28deg);box-shadow:inset 0 0 0 8px #f28bb7,0 0 0 12px #76d39a66;animation:cinema-orbit 12s ease-in-out infinite alternate}
.cinema-window__scene::after{width:clamp(90px,14vw,180px);height:clamp(42px,7vw,86px);left:48%;top:9%;border-radius:60% 12% 60% 12%;background:linear-gradient(135deg,#f58bb7,#b49aef 58%,#82d6a2);transform:translateZ(48px) rotate(-24deg);opacity:.62;animation:cinema-ribbon 9s ease-in-out infinite alternate}
.cinema-window__image{position:absolute;inset:0;overflow:hidden;transform:translateZ(0);backface-visibility:hidden}
.cinema-window__image img,.cinema-window__image video{display:block;width:100%;height:100%;min-height:inherit;object-fit:cover;object-position:center;animation:cinema-image-drift 12s ease-in-out infinite alternate}
.cinema-window__image--empty{position:absolute;inset:0;display:grid;place-content:center;color:white;text-align:center;padding:2rem}
.cinema-window__image--empty strong{font:400 clamp(2.6rem,7vw,6rem)/.95 var(--font-display)}
.cinema-window__shade{position:absolute;inset:0;background:linear-gradient(90deg,#081b13d9 0%,#081b1375 36%,transparent 78%),linear-gradient(0deg,#081b1359,transparent 55%);pointer-events:none}
.cinema-window__ambient{position:absolute;z-index:1;right:-8%;top:-25%;width:48%;aspect-ratio:1;border-radius:50%;filter:blur(70px);opacity:.38;mix-blend-mode:screen;pointer-events:none;animation:cinema-glow 8s ease-in-out infinite alternate}
.cinema-window__copy{position:absolute;z-index:3;left:clamp(1.5rem,6vw,5.5rem);bottom:clamp(2rem,6vw,5rem);width:min(55%,600px);color:#fff8ec;transform:translate3d(0,0,65px);transform-style:preserve-3d;text-shadow:0 3px 24px #0007;backface-visibility:hidden}
.cinema-window__copy p{margin:0 0 1rem;color:#ffb5d0;font:600 .65rem/1.2 var(--font-mono);letter-spacing:.2em}
.cinema-window__copy h3{display:block;margin:0;max-width:13ch;font:400 clamp(2.6rem,6.5vw,6rem)/.98 var(--font-display);letter-spacing:-.045em;overflow-wrap:normal}
.cinema-window__copy>span{display:block;margin-top:1.1rem;color:#fff8ecbf;font-size:.82rem}
.cinema-window__copy a{display:inline-flex;align-items:center;gap:.7rem;margin-top:2rem;padding-bottom:.5rem;border-bottom:1px solid #fff8ecb8;color:#fff8ec;font:600 .68rem/1 var(--font-mono);letter-spacing:.14em;transition:gap .25s ease}
.cinema-window__copy a:hover{gap:1.1rem}
.cinema-window__frame-line{position:absolute;z-index:4;inset:10px;border:1px solid #ffffff36;border-radius:13px;pointer-events:none;transform:translateZ(24px)}
.cinema-showcase__controls{margin-top:1.1rem}
.cinema-showcase__progress{display:flex;flex:1;gap:.42rem}
.cinema-showcase__progress button{flex:1;height:24px;padding:10px 0;background:transparent;cursor:pointer}
.cinema-showcase__progress button span{display:block;height:2px;background:color-mix(in srgb,var(--foreground) 18%,transparent);transition:background .3s,height .3s}
.cinema-showcase__progress button[aria-current=true] span{height:3px;background:#ed78a5}
.cinema-showcase__actions{display:flex;align-items:center;gap:.45rem}
.cinema-showcase__actions button{display:grid;width:42px;height:42px;place-items:center;border:1px solid color-mix(in srgb,var(--foreground) 22%,transparent);border-radius:50%;background:var(--background);transition:transform .25s,background .25s}
.cinema-showcase__actions button:hover{transform:translateY(-2px);background:#16845c;color:white}
.cinema-showcase__actions svg{width:17px;height:17px}
.cinema-showcase__hint{margin-top:.7rem;color:var(--muted-foreground);font-size:.72rem}
@keyframes cinema-scene-in{from{opacity:0;transform:translate3d(0,0,-80px) rotateY(-5deg) scale(.98);filter:blur(5px)}to{opacity:1;transform:translate3d(0,0,14px) rotateY(0) scale(1);filter:blur(0)}}
@keyframes cinema-image-drift{from{transform:scale(1.025) translate3d(0,0,0)}to{transform:scale(1.09) translate3d(-.8%,-.4%,0)}}
@keyframes cinema-orbit{from{transform:translate3d(0,0,32px) rotate(18deg)}to{transform:translate3d(-18px,16px,54px) rotate(48deg)}}
@keyframes cinema-ribbon{from{transform:translate3d(0,0,48px) rotate(-24deg) scale(.92)}to{transform:translate3d(18px,24px,66px) rotate(8deg) scale(1.08)}}
@keyframes cinema-glow{from{transform:translate3d(0,0,0) scale(.9);opacity:.25}to{transform:translate3d(-8%,9%,0) scale(1.12);opacity:.5}}
@media(hover:hover) and (pointer:fine){.cinema-window:hover .cinema-window__bezel{transform:translate3d(0,-5px,22px) rotateX(1.5deg) rotateY(-1deg);box-shadow:0 3px 0 #fff9,0 24px 42px #17271f40,0 55px 90px #17271f35}.cinema-window__bezel{transition:transform .8s cubic-bezier(.2,.8,.2,1),box-shadow .8s}.cinema-window:hover .cinema-window__copy{transform:translate3d(0,-4px,78px)}}
@media(max-width:640px){.cinema-window{min-height:470px}.cinema-window__scene{min-height:470px}.cinema-window__bezel{padding:9px}.cinema-window__copy{left:1.4rem;bottom:2.2rem;width:78%;transform:translateZ(42px)}.cinema-window__shade{background:linear-gradient(0deg,#081b13d9 0%,#081b1359 58%,transparent 100%)}.cinema-window__copy h3{font-size:clamp(2.5rem,12vw,4rem)}.cinema-showcase__topline{font-size:.54rem}.cinema-showcase__actions button{width:38px;height:38px}}
@media(prefers-reduced-motion:reduce){.cinema-window__scene,.cinema-window__scene::before,.cinema-window__scene::after,.cinema-window__image img,.cinema-window__image video,.cinema-window__ambient{animation:none!important}.cinema-window__bezel,.cinema-window__copy{transition:none!important}}
`;

export function CinematicShowcase() {
  const slides = useMemo(() => projects.filter((project) => visualWorlds[project.id]), []);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const current = slides[active];
  const world = current ? visualWorlds[current.id] : undefined;

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const move = (direction: number) => setActive((index) => (index + direction + slides.length) % slides.length);

  if (!current || !world) return null;

  return (
    <section className="cinema-showcase" aria-label="Cinematic selected work">
      <style>{styles}</style>
      <div className="cinema-showcase__topline">
        <span>AN IMMERSIVE INDEX OF SELECTED WORK</span>
        <span>{String(active + 1).padStart(2, "0")} <i>/</i> {String(slides.length).padStart(2, "0")}</span>
      </div>
      <div
        className="cinema-window"
        onPointerDown={(event) => { touchStart.current = event.clientX; }}
        onPointerUp={(event) => {
          if (touchStart.current === null) return;
          const delta = event.clientX - touchStart.current;
          touchStart.current = null;
          if (Math.abs(delta) > 48) move(delta < 0 ? 1 : -1);
        }}
        onPointerCancel={() => { touchStart.current = null; }}
      >
        <div className="cinema-window__backplate" aria-hidden="true" />
        <div className="cinema-window__bezel">
          <div className="cinema-window__scene" key={current.id} style={{ background: tones[world.tone] }}>
            {world.image ? (
              <div className="cinema-window__image">
                {current.id === "setare-fashion-house-film" ? (
                  <video autoPlay muted loop playsInline preload="metadata" aria-label={current.title}>
                    <source src={world.image} type="video/mp4" />
                  </video>
                ) : (
                  <img src={world.image} alt={current.title} loading="lazy" />
                )}
              </div>
            ) : (
              <div className="cinema-window__image--empty"><strong>{world.world}</strong></div>
            )}
            <div className="cinema-window__ambient" style={{ background: world.accent }} />
            <div className="cinema-window__shade" />
            <div className="cinema-window__copy">
              <p>{world.world}</p>
              <h3>{current.title}</h3>
              <span>{current.category}</span>
              <a href={`/work/${current.id}`}>ENTER PROJECT <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="cinema-window__frame-line" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="cinema-showcase__controls">
        <div className="cinema-showcase__progress" role="group" aria-label="Choose a project">
          {slides.map((slide, index) => (
            <button key={slide.id} type="button" aria-label={`Show ${slide.title}`} aria-current={index === active ? "true" : undefined} onClick={() => setActive(index)}><span /></button>
          ))}
        </div>
        <div className="cinema-showcase__actions">
          <button type="button" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft /></button>
          <button type="button" aria-label={paused ? "Resume automatic showcase" : "Pause automatic showcase"} onClick={() => setPaused((value) => !value)}>{paused ? <Play /> : <Pause />}</button>
          <button type="button" aria-label="Next project" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </div>
      <p className="cinema-showcase__hint">Swipe or use the arrows to explore the creative worlds · auto-advance every 7 seconds</p>
    </section>
  );
}
