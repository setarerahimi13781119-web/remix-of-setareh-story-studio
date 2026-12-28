import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { projects } from "@/data/portfolio";

const visualWorlds: Record<string, { image?: string; tone: string; accent: string; world: string }> = {
  "astree-emerald-hour": {
    image: "https://www.dropbox.com/scl/fi/jc6om3cd7vrh3xmzatxkz/astree_campaign_final_reference_board.png?rlkey=gj7f5r44vlf1kghe90bczem33&raw=1",
    tone: "emerald", accent: "#d8a0b2", world: "THE EMERALD HOUR",
  },
  "sayeh-character-design": {
    image: "https://www.dropbox.com/scl/fi/xxgfqf8ji9jqbjazo79kp/file_00000000056081f4a18d01e5b1e0b733.png?rlkey=t8lyhkljeu0gtoiqcrypvm1n9&raw=1",
    tone: "lilac", accent: "#b9a2d0", world: "CHARACTER STUDY",
  },
  "khaneh-shalvar": {
    image: "https://www.dropbox.com/scl/fi/9opb0khn2jedpgufmwtvl/copilot_image_1794860807764.png?rlkey=1rebrjfdhj9dqjbevync482ub&raw=1",
    tone: "rose", accent: "#d58b9b", world: "AUTUMN CAMPAIGN",
  },
  "khaneh-mod-setareh": {
    image: "https://www.dropbox.com/scl/fi/cv8n8v95qob28spz7hw9s/file_000000001e08820aba357c22c6315627.png?rlkey=yaf88ili4km1o2vpxi6usg52h&raw=1",
    tone: "sage", accent: "#a7b99b", world: "FASHION / BRAND WORLD",
  },
  "parla-perfume-ad": {
    image: "https://www.dropbox.com/scl/fi/8y91i4ep19hykupkpg3tj/lv_0_20261119214004.jpg?rlkey=yfk7l4lwc8pnxis336n27rpoz&raw=1",
    tone: "plum", accent: "#b68aa9", world: "FRAGRANCE FILM",
  },
  "turquoise-jewelry-set": {
    image: "https://www.dropbox.com/scl/fi/xu02n0326lzvadfh33fp6/final_carousel_slide_2_profile.jpg?rlkey=4pt5kfu7ajf95ni41a1une5i8&raw=1",
    tone: "sage", accent: "#a7b99b", world: "OBJECT / IMAGE-MAKING",
  },
  "turkish-coffee-packaging": {
    image: "https://www.dropbox.com/scl/fi/kvfuw5kdovtngybol6ia0/lv_0_20260919130442.jpg?rlkey=h11cbdjbe82q6ztuygi7zq91g&raw=1",
    tone: "olive", accent: "#b6a77d", world: "PACKAGING SYSTEM",
  },
  "setare-fashion-house-film": {
    image: "https://www.dropbox.com/scl/fi/ekhldz7uwyjlww1o6s5eq/VID_20261118_085945_038_bsl.mp4?rlkey=51mztc574pp8rb9faplrqyxq9&raw=1",
    tone: "rose", accent: "#d58b9b", world: "FASHION IN MOTION",
  },
  "moodbean": { tone: "olive", accent: "#b6a77d", world: "COFFEE RITUALS" },
  "random-pieces": { tone: "lilac", accent: "#b9a2d0", world: "GRAPHIC EXPERIMENTS" },
  "nikmehr": { image: "/assets/portfolio/nikmehr-v2.webp", tone: "emerald", accent: "#d8a0b2", world: "CONTENT / PUBLISHING" },
  "stillness-wellness-spaces": { image: "/assets/portfolio/stillness-2.webp", tone: "sage", accent: "#a7b99b", world: "SPACES / STILLNESS" },
};

const tones: Record<string, string> = {
  emerald: "linear-gradient(125deg,#102f25 0%,#315d47 48%,#b7c3a3 100%)",
  sage: "linear-gradient(125deg,#536b58 0%,#a7b99b 55%,#e9dfd0 100%)",
  olive: "linear-gradient(125deg,#4c5036 0%,#aaa27b 55%,#eee2d0 100%)",
  rose: "linear-gradient(125deg,#754451 0%,#c77d8d 55%,#f0d7d2 100%)",
  plum: "linear-gradient(125deg,#49334d 0%,#99718f 55%,#e6d5e6 100%)",
  lilac: "linear-gradient(125deg,#51445f 0%,#a18bb8 55%,#e8dff0 100%)",
};

export function CinematicShowcase() {
  const slides = useMemo(() => projects.filter((project) => visualWorlds[project.id]), []);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = slides[active];
  const world = current ? visualWorlds[current.id] : undefined;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const move = (direction: number) => setActive((index) => (index + direction + slides.length) % slides.length);

  if (!current || !world) return null;

  return (
    <section
      className="cinema-showcase"
      aria-label="Cinematic selected work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="cinema-showcase__topline">
        <span>AN IMMERSIVE INDEX OF SELECTED WORK</span>
        <span>{String(active + 1).padStart(2, "0")} <i>/</i> {String(slides.length).padStart(2, "0")}</span>
      </div>
      <div className={`cinema-window cinema-window--${world.tone}`} style={{ background: tones[world.tone] }}>
        <div className="cinema-window__ambient" style={{ background: world.accent }} />
        <div className="cinema-window__image">
          {world.image ? (
            current.id === "setare-fashion-house-film" ? (
              <video key={current.id} autoPlay muted loop playsInline preload="metadata" aria-label={current.title}>
                <source src={world.image} type="video/mp4" />
              </video>
            ) : (
              <img key={current.id} src={world.image} alt={current.title} loading="lazy" />
            )
          ) : (
            <div className="cinema-window__abstract" aria-hidden="true">
              <span>{world.world}</span><b>{current.title}</b>
            </div>
          )}
        </div>
        <div className="cinema-window__shade" />
        <div className="cinema-window__copy">
          <p>{world.world}</p>
          <h3>{current.title}</h3>
          <span>{current.category}</span>
          <a href={`/work/${current.id}`}>ENTER PROJECT <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="cinema-window__frame-line" aria-hidden="true" />
      </div>
      <div className="cinema-showcase__controls">
        <div className="cinema-showcase__progress" role="group" aria-label="Choose a project">
          {slides.map((slide, index) => (
            <button key={slide.id} type="button" aria-label={`Show ${slide.title}`} aria-current={index === active ? "true" : undefined} onClick={() => setActive(index)}>
              <span />
            </button>
          ))}
        </div>
        <div className="cinema-showcase__actions">
          <button type="button" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft /></button>
          <button type="button" aria-label={paused ? "Resume automatic showcase" : "Pause automatic showcase"} onClick={() => setPaused((value) => !value)}>{paused ? <Play /> : <Pause />}</button>
          <button type="button" aria-label="Next project" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </div>
      <p className="cinema-showcase__hint">Use the arrows or swipe to move between creative worlds</p>
    </section>
  );
}
