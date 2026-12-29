import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { projects } from "@/data/portfolio";

type EmblemKind =
  | "gem" | "face" | "fabric" | "coat" | "flower" | "coffee"
  | "collage" | "jewel" | "package" | "media" | "arch" | "ribbon";

type ProjectWorld = {
  kind: EmblemKind;
  tone: string;
  accent: string;
  world: string;
  note: string;
};

const visualWorlds: Record<string, ProjectWorld> = {
  "astree-emerald-hour": { kind: "gem", tone: "emerald", accent: "#83e0b0", world: "THE EMERALD HOUR", note: "A fashion world shaped by light, movement and emerald reflections." },
  "sayeh-character-design": { kind: "face", tone: "lilac", accent: "#c5a9ff", world: "CHARACTER STUDY", note: "An original character, revealed through form and expression." },
  "setare-fashion-house-film": { kind: "fabric", tone: "rose", accent: "#f18bb6", world: "FASHION IN MOTION", note: "A moving study of silhouette, fabric and atmosphere." },
  "khaneh-shalvar": { kind: "coat", tone: "rose", accent: "#f5a1bc", world: "AUTUMN CAMPAIGN", note: "A seasonal fashion story built around shape and texture." },
  "khaneh-mod-setareh": { kind: "flower", tone: "sage", accent: "#f19ac0", world: "FASHION / BRAND WORLD", note: "A fashion identity explored through expressive visual forms." },
  moodbean: { kind: "coffee", tone: "olive", accent: "#e7c68b", world: "COFFEE RITUALS", note: "The sensory rhythm of coffee, from bean to espresso." },
  "random-pieces": { kind: "collage", tone: "lilac", accent: "#e9a1ca", world: "GRAPHIC EXPERIMENTS", note: "A playful archive of color, typography and composition." },
  "turquoise-jewelry-set": { kind: "jewel", tone: "sage", accent: "#73d9cf", world: "OBJECT / IMAGE-MAKING", note: "A turquoise jewelry concept developed through AI-led visuals." },
  "turkish-coffee-packaging": { kind: "package", tone: "olive", accent: "#d8b878", world: "PACKAGING SYSTEM", note: "A three-roast packaging family with one visual language." },
  nikmehr: { kind: "media", tone: "emerald", accent: "#f08db7", world: "CONTENT / PUBLISHING", note: "Content coordination and publishing across social channels." },
  "stillness-wellness-spaces": { kind: "arch", tone: "sage", accent: "#a9d8c4", world: "SPACES / STILLNESS", note: "Quiet environments, natural materials and restorative atmosphere." },
  "parla-perfume-ad": { kind: "ribbon", tone: "plum", accent: "#d7a8ef", world: "FRAGRANCE FILM", note: "A fragrance story expressed through fluid form and motion." },
};

const palettes: Record<string, { deep: string; mid: string; light: string; glow: string }> = {
  emerald: { deep: "#07533f", mid: "#14966c", light: "#b7f4d0", glow: "#7ce6b4" },
  lilac: { deep: "#57427d", mid: "#a68be7", light: "#f0e5ff", glow: "#c6a9ff" },
  rose: { deep: "#7b3659", mid: "#e879a5", light: "#ffe0ed", glow: "#ff9fc4" },
  sage: { deep: "#285f4b", mid: "#72c99b", light: "#e2f5df", glow: "#a9e8c1" },
  olive: { deep: "#4b5c2c", mid: "#9dbd5c", light: "#f2e7b6", glow: "#d5d88b" },
  plum: { deep: "#4e3768", mid: "#a57bd0", light: "#f0ddff", glow: "#d1a7ef" },
};

function EmblemArtwork({ kind, tone, accent }: { kind: EmblemKind; tone: string; accent: string }) {
  const p = palettes[tone];
  const common = (
    <defs>
      <linearGradient id="emblem-glass" x1=".12" y1=".04" x2=".88" y2=".96">
        <stop offset="0" stopColor="#fff" stopOpacity="1" />
        <stop offset=".12" stopColor={p.light} stopOpacity=".98" />
        <stop offset=".29" stopColor={accent} stopOpacity=".94" />
        <stop offset=".48" stopColor={p.mid} stopOpacity=".98" />
        <stop offset=".72" stopColor={p.deep} stopOpacity=".94" />
        <stop offset=".88" stopColor={p.mid} stopOpacity=".98" />
        <stop offset="1" stopColor={p.deep} />
      </linearGradient>
      <linearGradient id="emblem-bevel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".98" />
        <stop offset=".18" stopColor="#fff" stopOpacity=".32" />
        <stop offset=".42" stopColor={accent} stopOpacity=".42" />
        <stop offset=".68" stopColor={p.deep} stopOpacity=".12" />
        <stop offset="1" stopColor="#fff" stopOpacity=".72" />
      </linearGradient>
      <radialGradient id="emblem-volume" cx=".28" cy=".18" r=".88">
        <stop offset="0" stopColor="#fff" stopOpacity=".98" />
        <stop offset=".16" stopColor={p.light} stopOpacity=".88" />
        <stop offset=".4" stopColor={accent} stopOpacity=".46" />
        <stop offset=".72" stopColor={p.mid} stopOpacity=".18" />
        <stop offset="1" stopColor={p.deep} stopOpacity=".72" />
      </radialGradient>
      <linearGradient id="emblem-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".3" stopColor={accent} />
        <stop offset=".62" stopColor={p.mid} />
        <stop offset="1" stopColor={p.deep} />
      </linearGradient>
      <radialGradient id="emblem-core" cx=".28" cy=".2" r=".9">
        <stop offset="0" stopColor="#fff" stopOpacity=".95" />
        <stop offset=".3" stopColor={p.light} stopOpacity=".95" />
        <stop offset="1" stopColor={p.mid} />
      </radialGradient>
      <filter id="emblem-shadow" x="-60%" y="-60%" width="220%" height="240%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="13" />
        <feOffset dy="22" />
        <feColorMatrix values="0 0 0 0 .12 0 0 0 0 .16 0 0 0 0 .14 0 0 0 .28 0" />
        <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <linearGradient id="emblem-specular" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".88" />
        <stop offset=".18" stopColor="#fff" stopOpacity=".08" />
        <stop offset=".48" stopColor={accent} stopOpacity=".12" />
        <stop offset=".72" stopColor="#fff" stopOpacity=".02" />
        <stop offset="1" stopColor="#fff" stopOpacity=".58" />
      </linearGradient>
      <radialGradient id="emblem-reflection" cx=".2" cy=".12" r=".78">
        <stop offset="0" stopColor="#fff" stopOpacity=".76" />
        <stop offset=".24" stopColor="#fff" stopOpacity=".18" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <filter id="emblem-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="13" />
      </filter>
      <filter id="emblem-sculpt" x="-55%" y="-55%" width="210%" height="230%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="8" result="softShadow" />
        <feOffset in="softShadow" dx="3" dy="19" result="offsetShadow" />
        <feColorMatrix in="offsetShadow" type="matrix" values="0 0 0 0 .025 0 0 0 0 .09 0 0 0 0 .075 0 0 0 .42 0" result="deepShadow" />
        <feSpecularLighting in="SourceAlpha" surfaceScale="11" specularConstant="1.05" specularExponent="34" lightingColor="#fff" result="specular">
          <fePointLight x="-210" y="-260" z="330" />
        </feSpecularLighting>
        <feComposite in="specular" in2="SourceAlpha" operator="in" result="specularClip" />
        <feMerge><feMergeNode in="deepShadow" /><feMergeNode in="SourceGraphic" /><feMergeNode in="specularClip" /></feMerge>
      </filter>
      <filter id="emblem-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="12" />
        <feColorMatrix values="1 0 0 0 .5 0 1 0 0 .5 0 0 1 0 .5 0 0 0 .12 0" />
      </filter>
    </defs>
  );

  let art;
  switch (kind) {
    case "gem":
      art = <g filter="url(#emblem-shadow)">
        <path d="M250 45 365 112 405 245 250 420 95 245 135 112Z" fill="url(#emblem-glass)" stroke="#fff" strokeOpacity=".8" strokeWidth="3" />
        <path d="M135 112 250 45 365 112 250 160Z" fill="#fff" fillOpacity=".42" />
        <path d="m95 245 155-85v260Z" fill={p.deep} fillOpacity=".35" />
        <path d="m405 245-155-85v260Z" fill={p.light} fillOpacity=".3" />
        <path d="m135 112 115 48 115-48M95 245l155-85 155 85M250 160v260" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="2" />
        <path d="M250 45 250 160 365 112" fill="#fff" fillOpacity=".28" />
        <path d="M150 80c-28 25-42 55-46 85" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".8" />
      </g>;
      break;
    case "face":
      art = <g filter="url(#emblem-shadow)">
        <path d="M250 62c94 0 154 66 154 157 0 102-66 177-154 205-88-28-154-103-154-205C96 128 156 62 250 62Z" fill="url(#emblem-glass)" stroke="#fff" strokeOpacity=".75" strokeWidth="3" />
        <path d="M153 190c26-42 63-62 98-62s72 20 98 62c-25 46-60 70-98 70s-73-24-98-70Z" fill={p.deep} fillOpacity=".58" />
        <path d="M185 190c18-18 40-27 65-27s47 9 65 27c-18 18-40 27-65 27s-47-9-65-27Z" fill="#fff" fillOpacity=".92" />
        <ellipse cx="250" cy="190" rx="18" ry="25" fill={p.deep} />
        <path d="M177 292c42 38 104 38 146 0" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".75" />
        <path d="M250 62c-52 45-82 105-82 175 0 71 30 130 82 187" fill="none" stroke="#fff" strokeOpacity=".42" strokeWidth="3" />
      </g>;
      break;
    case "fabric":
      art = <g filter="url(#emblem-shadow)">
        <path d="M132 100c54 34 71 91 48 152-20 54-7 103 43 149-92-28-135-90-111-167 15-48 21-91 20-134Z" fill="url(#emblem-glass)" stroke="#fff" strokeOpacity=".78" strokeWidth="3" />
        <path d="M240 58c52 55 64 116 34 183-25 55-17 108 25 158-83-37-115-101-84-174 25-59 33-112 25-167Z" fill="url(#emblem-metal)" stroke="#fff" strokeOpacity=".78" strokeWidth="3" />
        <path d="M344 108c35 53 33 107-7 163-36 49-41 92-10 132-77-47-87-108-35-175 36-46 53-86 52-120Z" fill="url(#emblem-glass)" stroke="#fff" strokeOpacity=".78" strokeWidth="3" />
        <path d="M148 126c24 54 25 96 4 144M254 91c22 60 22 107-2 154M349 137c11 48 2 89-25 127" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".8" />
      </g>;
      break;
    case "coat":
      art = <g filter="url(#emblem-shadow)">
        <path d="m177 82 73 42 73-42 76 72-52 72-24-20v188H177V206l-24 20-52-72Z" fill="url(#emblem-glass)" stroke="#fff" strokeWidth="3" />
        <path d="m177 82 73 42-45 89-53-59ZM323 82l-73 42 45 89 53-59Z" fill="url(#emblem-metal)" stroke="#fff" strokeOpacity=".78" strokeWidth="2" />
        <path d="m250 124-45 89 45 159 45-159Z" fill={p.deep} fillOpacity=".32" />
        <path d="M250 124v248M177 206h146" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="3" />
        <circle cx="266" cy="250" r="5" fill="#fff"/><circle cx="266" cy="288" r="5" fill="#fff"/>
      </g>;
      break;
    case "ribbon":
      art = <g filter="url(#emblem-shadow)">
        <path d="M160 112c-16-38 15-71 55-58l133 44c44 15 50 68 10 92l-91 54c-32 19-28 55 7 67l64 22c46 16 42 73-7 83l-117 22c-45 8-70-44-35-74l81-69c25-21 17-52-16-62l-52-16c-35-11-48-67-32-105Z" fill="url(#emblem-glass)" stroke="#fff" strokeWidth="3"/>
        <path d="M173 103c-3-24 15-37 38-30l133 44c20 7 22 28 4 39l-91 54c-55 33-46 106 18 128l64 22c24 8 21 34-4 39l-117 22c-24 5-38-20-19-37l81-69c47-40 31-105-29-124l-52-16c-18-6-28-39-26-72Z" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".78"/>
        <path d="M185 70c26-9 49-2 69 14M329 358c18 4 35-1 48-15" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
      </g>;
      break;
    case "flower":
      art = <g filter="url(#emblem-shadow)">
        {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="250" cy="130" rx="54" ry="108" transform={`rotate(${i * 45} 250 250)`} fill={i % 2 ? "url(#emblem-metal)" : "url(#emblem-glass)"} stroke="#fff" strokeOpacity=".72" strokeWidth="2.5" />)}
        <circle cx="250" cy="250" r="67" fill="url(#emblem-core)" stroke="#fff" strokeWidth="4" />
        <circle cx="250" cy="250" r="28" fill={p.deep} fillOpacity=".5" />
        <path d="M220 238c20-25 43-25 63 0" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </g>;
      break;
    case "coffee":
      art = <g filter="url(#emblem-shadow)">
        <path d="M250 70c82 0 143 72 143 160 0 90-64 161-143 161S107 320 107 230C107 142 168 70 250 70Z" fill="url(#emblem-glass)" stroke="#fff" strokeOpacity=".8" strokeWidth="3" />
        <path d="M249 84c-38 49-58 96-58 146 0 55 21 104 59 148-73-6-121-68-121-148 0-77 48-140 120-146Z" fill={p.deep} fillOpacity=".38" />
        <path d="M254 82c-37 59-50 104-50 151 0 49 17 96 53 145" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".82" />
        <ellipse cx="310" cy="130" rx="24" ry="9" transform="rotate(-24 310 130)" fill="#fff" opacity=".7" />
      </g>;
      break;
    case "collage":
      art = <g filter="url(#emblem-shadow)">
        <path d="m105 132 140-78 133 88-142 85Z" fill="url(#emblem-glass)" stroke="#fff" strokeWidth="3" />
        <path d="m105 132 136 95v168L105 300Z" fill={p.deep} fillOpacity=".68" />
        <path d="m241 227 137-85v157l-137 96Z" fill="url(#emblem-metal)" />
        <path d="m165 105 145 87-76 44-143-89Z" fill={p.light} fillOpacity=".82" />
        <circle cx="325" cy="92" r="45" fill={accent} stroke="#fff" strokeWidth="3" />
        <path d="M84 330c54-39 100-39 151 0s98 39 151 0" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
      </g>;
      break;
    case "jewel":
      art = <g filter="url(#emblem-shadow)">
        <path d="M250 55c85 0 145 66 145 148 0 94-75 163-145 208-70-45-145-114-145-208 0-82 60-148 145-148Z" fill="url(#emblem-glass)" stroke="#fff" strokeWidth="3" />
        <path d="M250 55c-46 59-69 109-69 151 0 64 29 122 69 205 40-83 69-141 69-205 0-42-23-92-69-151Z" fill={p.deep} fillOpacity=".25" />
        <path d="M250 55v356M105 203h290M181 206l69-151 69 151-69 150Z" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="3" />
        <circle cx="250" cy="205" r="18" fill="#fff" opacity=".85" />
      </g>;
      break;
    case "package":
      art = <g filter="url(#emblem-shadow)">
        <path d="m130 120 120-68 120 68v210l-120 72-120-72Z" fill="url(#emblem-glass)" stroke="#fff" strokeWidth="3" />
        <path d="m130 120 120 70 120-70M250 190v212" fill="none" stroke="#fff" strokeOpacity=".78" strokeWidth="3" />
        <path d="m163 143 87 50 87-50v158l-87 52-87-52Z" fill={p.deep} fillOpacity=".35" />
        <path d="M198 226c24-24 80-24 104 0M198 258c24 24 80 24 104 0" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".85" />
      </g>;
      break;
    case "media":
      art = <g filter="url(#emblem-shadow)">
        <rect x="106" y="106" width="215" height="215" rx="44" transform="rotate(-12 213 213)" fill="url(#emblem-glass)" stroke="#fff" strokeWidth="3" />
        <rect x="176" y="147" width="215" height="215" rx="44" transform="rotate(10 283 254)" fill="url(#emblem-metal)" stroke="#fff" strokeWidth="3" />
        <path d="m237 214 73 43-73 43Z" fill="#fff" />
        <path d="M85 95c-25 35-37 73-37 114M415 335c25-35 37-73 37-114" fill="none" stroke={accent} strokeWidth="9" strokeLinecap="round" />
      </g>;
      break;
    case "arch":
      art = <g filter="url(#emblem-shadow)">
        <path d="M110 390V210c0-83 63-150 140-150s140 67 140 150v180h-58V210c0-49-37-90-82-90s-82 41-82 90v180Z" fill="url(#emblem-glass)" stroke="#fff" strokeWidth="3" />
        <path d="M175 390V214c0-44 33-80 75-80s75 36 75 80v176h-38V214c0-22-16-40-37-40s-37 18-37 40v176Z" fill={p.deep} fillOpacity=".34" />
        <path d="M85 405c55-24 105-24 165 0s110 24 165 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      </g>;
      break;
  }

  return (
    <svg className="living-emblem__svg" viewBox="0 0 500 500" role="img" aria-label={kind.replace("-", " ")}>
      {common}
      <ellipse cx="250" cy="432" rx="138" ry="20" fill={p.deep} opacity=".25" filter="url(#emblem-glow)" />
      <g filter="url(#emblem-sculpt)">
        {art}
      </g>
      <path d="M105 112c-8 14-13 30-14 47M388 325c8-13 13-29 14-46" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".62" />
      <path d="M110 105c70-56 162-65 246-4 44 32 68 87 70 145" fill="none" stroke="url(#emblem-specular)" strokeWidth="18" strokeLinecap="round" opacity=".54" />
      <path d="M128 350c54 56 136 80 216 50" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".24" />
      <ellipse cx="202" cy="130" rx="76" ry="28" transform="rotate(-32 202 130)" fill="url(#emblem-reflection)" opacity=".34" />
      <circle cx="390" cy="105" r="5" fill="#fff" opacity=".8" />
      <circle cx="110" cy="365" r="3.5" fill={accent} opacity=".9" />
      <path d="M250 45 365 112 405 245 250 420 95 245 135 112Z" fill="none" stroke="url(#emblem-bevel)" strokeWidth="1.5" opacity=".3" />
      <rect x="0" y="0" width="500" height="500" fill="#fff" filter="url(#emblem-grain)" opacity=".055" pointerEvents="none" />
    </svg>
  );
}

export function CinematicShowcase() {
  const slides = useMemo(() => projects.filter((project) => visualWorlds[project.id]), []);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const touchStart = useRef<number | null>(null);
  const current = slides[active];
  const world = current ? visualWorlds[current.id] : undefined;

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
    event.currentTarget.style.setProperty("--tilt-x", `${(-y * 9).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x * 11).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--pointer-x", `${(x * 34).toFixed(1)}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${(y * 28).toFixed(1)}px`);
  };

  const resetTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
    event.currentTarget.style.setProperty("--pointer-x", "0px");
    event.currentTarget.style.setProperty("--pointer-y", "0px");
  };

  if (!current || !world) return null;

  return (
    <section className="living-showcase" aria-label="Explore selected creative projects" style={{ "--living-accent": world.accent } as CSSProperties}>
      <style>{`
        .living-showcase{--living-ink:#174b35;position:relative;isolation:isolate;margin-block:clamp(2rem,6vw,5.5rem);padding:clamp(1rem,3vw,2rem) 0 1.5rem;color:var(--living-ink);text-align:center;overflow:hidden}
        .living-showcase::before{content:"";position:absolute;z-index:-1;inset:4% 12% 8%;background:radial-gradient(ellipse at 50% 40%,color-mix(in srgb,var(--living-accent) 22%,transparent),transparent 58%),radial-gradient(ellipse at 50% 78%,color-mix(in srgb,var(--living-accent) 12%,transparent),transparent 54%);filter:blur(18px);pointer-events:none}
        .living-showcase__eyebrow{margin:0 0 .8rem;color:color-mix(in srgb,var(--living-ink) 66%,transparent);font:600 .65rem/1.2 var(--font-mono);letter-spacing:.2em;text-transform:uppercase}
        .living-showcase__stage{position:relative;display:grid;place-items:center;min-height:clamp(390px,52vw,620px);touch-action:pan-y;--tilt-x:0deg;--tilt-y:0deg}
        .living-showcase__halo{position:absolute;width:min(66vw,520px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--living-accent) 20%,transparent),transparent 68%);filter:blur(34px);opacity:.75;animation:living-halo 7s ease-in-out infinite alternate;pointer-events:none}\n        .living-showcase__orbs{position:absolute;inset:4% 5%;z-index:1;pointer-events:none;perspective:900px}\n        .living-showcase__orb{position:absolute;display:block;width:clamp(22px,4.2vw,58px);aspect-ratio:1;border-radius:50%;border:1px solid rgba(255,255,255,.78);background:radial-gradient(circle at 27% 20%,rgba(255,255,255,.98) 0 5%,rgba(255,255,255,.62) 12%,transparent 29%),radial-gradient(circle at 34% 30%,var(--orb-light),var(--orb-mid) 48%,var(--orb-deep) 82%,rgba(255,255,255,.7) 100%);box-shadow:inset -8px -10px 18px rgba(15,48,37,.16),inset 5px 5px 12px rgba(255,255,255,.66),0 12px 24px rgba(28,55,43,.12),0 0 24px color-mix(in srgb,var(--orb-mid) 30%,transparent);transform:translate3d(var(--pointer-x,0),var(--pointer-y,0),var(--orb-depth,0))}\n        .living-showcase__orb::after{content:"";position:absolute;top:15%;left:18%;width:28%;height:13%;border-radius:50%;background:rgba(255,255,255,.9);filter:blur(1px);transform:rotate(-32deg)}\n        .living-showcase__orb--one{--orb-light:#fff0f6;--orb-mid:#f4a8c7;--orb-deep:#c65c8c;--orb-depth:70px;top:14%;left:13%;width:clamp(28px,5vw,68px);animation:living-orb-one 8.5s ease-in-out infinite}\n        .living-showcase__orb--two{--orb-light:#e9fff2;--orb-mid:#78cda0;--orb-deep:#176b4d;--orb-depth:115px;top:8%;right:15%;width:clamp(24px,4.2vw,56px);animation:living-orb-two 10s ease-in-out infinite}\n        .living-showcase__orb--three{--orb-light:#fff8e9;--orb-mid:#e7d8bd;--orb-deep:#a88b67;--orb-depth:35px;bottom:20%;left:19%;width:clamp(18px,3vw,42px);animation:living-orb-three 7.4s ease-in-out infinite}\n        .living-showcase__orb--four{--orb-light:#f5edff;--orb-mid:#b9a0e8;--orb-deep:#70549e;--orb-depth:95px;bottom:16%;right:14%;width:clamp(25px,4.5vw,62px);animation:living-orb-four 9.2s ease-in-out infinite}\n        .living-showcase__orb--five{--orb-light:#fff0f5;--orb-mid:#e88eae;--orb-deep:#a94770;--orb-depth:55px;top:48%;right:7%;width:clamp(14px,2.4vw,32px);animation:living-orb-five 6.8s ease-in-out infinite}
        .living-emblem{position:relative;display:block;width:min(72vw,470px);aspect-ratio:1;transform:perspective(1000px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y));transform-style:preserve-3d;transition:transform 700ms cubic-bezier(.2,.8,.2,1),filter 700ms;filter:drop-shadow(0 28px 30px color-mix(in srgb,var(--living-accent) 22%,transparent));animation:living-arrive 900ms cubic-bezier(.18,.75,.2,1) both;outline:none}
        .living-emblem::before{content:"";position:absolute;inset:13% 17% 5%;border-radius:50%;background:radial-gradient(ellipse,color-mix(in srgb,var(--living-accent) 28%,transparent),transparent 68%);filter:blur(26px);transform:translateZ(-50px);pointer-events:none}
        .living-emblem:hover{filter:drop-shadow(0 38px 42px color-mix(in srgb,var(--living-accent) 34%,transparent))}
        .living-emblem__svg{display:block;width:100%;height:100%;overflow:visible;transform:translateZ(30px);animation:living-bob 5.8s ease-in-out infinite;filter:saturate(1.2) contrast(1.12) brightness(1.035) drop-shadow(0 10px 12px rgba(13,42,32,.14))}
        .living-emblem__svg path,.living-emblem__svg ellipse,.living-emblem__svg circle,.living-emblem__svg rect{vector-effect:non-scaling-stroke}
        .living-emblem__svg path[fill^="url"],.living-emblem__svg ellipse[fill^="url"],.living-emblem__svg circle[fill^="url"],.living-emblem__svg rect[fill^="url"]{paint-order:stroke fill}
        .living-emblem:after{content:"";position:absolute;inset:8% 12% 12%;border-radius:48%;background:linear-gradient(112deg,transparent 18%,rgba(255,255,255,.08) 32%,rgba(255,255,255,.48) 43%,rgba(255,255,255,.1) 49%,transparent 65%);filter:blur(5px);mix-blend-mode:screen;opacity:.82;transform:translateX(-22%) rotate(-12deg);animation:living-glint 5.8s ease-in-out infinite;pointer-events:none}
        .living-showcase__project{margin:0 auto;max-width:760px;padding:0 1rem}
        .living-showcase__world{margin:0 0 .65rem;color:var(--living-accent);font:700 .65rem/1.2 var(--font-mono);letter-spacing:.2em}
        .living-showcase__title{margin:0;color:var(--living-ink);font:500 clamp(1.7rem,4vw,3.2rem)/1.08 var(--font-display);letter-spacing:-.045em}
        .living-showcase__note{max-width:48ch;margin:.8rem auto 0;color:var(--muted-foreground);font-size:.9rem;line-height:1.6}
        .living-showcase__enter{display:inline-flex;align-items:center;gap:.65rem;margin-top:1.35rem;padding:.7rem 0;border-bottom:1px solid color-mix(in srgb,var(--living-accent) 65%,transparent);color:var(--living-ink);font:700 .68rem/1 var(--font-mono);letter-spacing:.16em;text-decoration:none;transition:gap .25s ease,color .25s ease}
        .living-showcase__enter:hover{gap:1.05rem;color:var(--living-accent)}
        .living-showcase__controls{display:flex;align-items:center;justify-content:center;gap:1rem;margin:1.5rem auto 0}
        .living-showcase__dots{display:flex;align-items:center;gap:.42rem}
        .living-showcase__dots button{width:8px;height:8px;padding:0;border:0;border-radius:50%;background:color-mix(in srgb,var(--living-ink) 24%,transparent);transition:width .25s,background .25s;cursor:pointer}
        .living-showcase__dots button[aria-current=true]{width:25px;border-radius:9px;background:var(--living-accent)}
        .living-showcase__actions{display:flex;gap:.4rem}
        .living-showcase__actions button{display:grid;place-items:center;width:38px;height:38px;border:1px solid color-mix(in srgb,var(--living-ink) 20%,transparent);border-radius:50%;background:color-mix(in srgb,var(--background) 78%,transparent);color:var(--living-ink);cursor:pointer;transition:transform .25s,background .25s}
        .living-showcase__actions button:hover{transform:translateY(-2px);background:var(--living-ink);color:#fff}
        .living-showcase__actions svg{width:15px;height:15px}
        .living-showcase__hint{margin:.8rem 0 0;color:var(--muted-foreground);font-size:.7rem}
        @keyframes living-orb-one{0%,100%{translate:0 0;scale:1}50%{translate:13px -24px;scale:1.08}}\n        @keyframes living-orb-two{0%,100%{translate:0 0;scale:1}50%{translate:-18px 22px;scale:.94}}\n        @keyframes living-orb-three{0%,100%{translate:0 0}50%{translate:-9px -18px}}\n        @keyframes living-orb-four{0%,100%{translate:0 0;scale:1}50%{translate:12px -20px;scale:1.06}}\n        @keyframes living-orb-five{0%,100%{translate:0 0}50%{translate:-10px 15px}}\n        @keyframes living-bob{0%,100%{transform:translate3d(0,0,30px) rotate(-1deg)}50%{transform:translate3d(0,-13px,30px) rotate(1.2deg)}}
        @keyframes living-halo{from{transform:scale(.88);opacity:.5}to{transform:scale(1.08);opacity:.9}}
        @keyframes living-glint{0%,18%{transform:translateX(-34%) rotate(-12deg);opacity:0}34%{opacity:.72}58%{transform:translateX(32%) rotate(-12deg);opacity:.38}78%,100%{transform:translateX(42%) rotate(-12deg);opacity:0}}
        @keyframes living-arrive{from{opacity:0;transform:perspective(1000px) translate3d(0,30px,-80px) rotateX(-9deg) scale(.86);filter:blur(8px)}to{opacity:1;transform:perspective(1000px) translate3d(0,0,0) rotateX(0) scale(1);filter:blur(0)}}
        @media(hover:hover) and (pointer:fine){.living-showcase__stage:hover .living-emblem{transition-duration:180ms}.living-showcase__stage:hover .living-emblem__svg{animation-duration:3.8s}}
        @media(max-width:640px){.living-showcase__stage{min-height:clamp(300px,88vw,430px)}.living-emblem{width:min(86vw,390px)}.living-showcase__orbs{inset:2% 1%}.living-showcase__orb--one{left:4%;top:12%}.living-showcase__orb--two{right:5%;top:8%}.living-showcase__orb--three{left:7%;bottom:16%}.living-showcase__orb--four{right:4%;bottom:13%}.living-showcase__orb--five{right:1%;top:47%}.living-showcase__note{font-size:.82rem}.living-showcase__controls{margin-top:1.1rem}}
        @media(prefers-reduced-motion:reduce){.living-emblem,.living-emblem__svg,.living-showcase__halo{animation:none!important;transition:none!important}.living-emblem{transform:none!important}}
      `}</style>
      <p className="living-showcase__eyebrow">A living index of selected work · {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</p>
      <div
        className="living-showcase__stage"
        style={{ "--living-accent": world.accent } as CSSProperties}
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
        <div className="living-showcase__halo" aria-hidden="true" />\n        <div className="living-showcase__orbs" aria-hidden="true">\n          <span className="living-showcase__orb living-showcase__orb--one" />\n          <span className="living-showcase__orb living-showcase__orb--two" />\n          <span className="living-showcase__orb living-showcase__orb--three" />\n          <span className="living-showcase__orb living-showcase__orb--four" />\n          <span className="living-showcase__orb living-showcase__orb--five" />\n        </div>
        <a
          className="living-emblem"
          href={`/work/${current.id}`}
          aria-label={`Explore ${current.title}`}
          key={current.id}
        >
          <EmblemArtwork kind={world.kind} tone={world.tone} accent={world.accent} />
        </a>
      </div>
      <div className="living-showcase__project" key={`copy-${current.id}`}>
        <p className="living-showcase__world">{world.world}</p>
        <h3 className="living-showcase__title">{current.title}</h3>
        <p className="living-showcase__note">{world.note}</p>
        <a className="living-showcase__enter" href={`/work/${current.id}`}>
          DISCOVER PROJECT <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="living-showcase__controls">
        <div className="living-showcase__dots" role="group" aria-label="Choose a project">
          {slides.map((slide, index) => (
            <button key={slide.id} type="button" aria-label={`Show ${slide.title}`} aria-current={index === active ? "true" : undefined} onClick={() => { setActive(index); setPaused(true); }}>
              <span className="sr-only">{slide.title}</span>
            </button>
          ))}
        </div>
        <div className="living-showcase__actions">
          <button type="button" aria-label="Previous project" onClick={() => { move(-1); setPaused(true); }}><ArrowLeft /></button>
          <button type="button" aria-label={paused ? "Resume automatic showcase" : "Pause automatic showcase"} onClick={() => setPaused((value) => !value)}>{paused ? <Play /> : <Pause />}</button>
          <button type="button" aria-label="Next project" onClick={() => { move(1); setPaused(true); }}><ArrowRight /></button>
        </div>
      </div>
      <p className="living-showcase__hint">Move to explore · Select the sculpture to enter its world</p>
    </section>
  );
}
