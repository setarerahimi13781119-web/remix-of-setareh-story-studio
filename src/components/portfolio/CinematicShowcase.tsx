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
    accent: "#0e9f6e",
    kicker: "THE EMERALD HOUR",
    note: "A cinematic fashion story shaped by emerald light, movement and atmosphere.",
    fit: "contain",
  },
  "sayeh-character-design": {
    src: "https://www.dropbox.com/scl/fi/xxgfqf8ji9jqbjazo79kp/file_00000000056081f4a18d01e5b1e0b733.png?rlkey=t8lyhkljeu0gtoiqcrypvm1n9&raw=1",
    alt: "SAYEH original character design",
    treatment: "lilac",
    accent: "#a78bfa",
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
    accent: "#f472b6",
    kicker: "FASHION IN MOTION",
    note: "A moving study of silhouette, fabric and seasonal atmosphere.",
    fit: "cover",
  },
  "khaneh-shalvar": {
    src: "https://www.dropbox.com/scl/fi/9opb0khn2jedpgufmwtvl/copilot_image_1794860807764.png?rlkey=1rebrjfdhj9dqjbevync482ub&raw=1",
    alt: "Khaneh Shalvar autumn fashion campaign",
    treatment: "rose",
    accent: "#db2777",
    kicker: "AUTUMN CAMPAIGN",
    note: "A fashion campaign direction built around texture, styling and warm seasonal tones.",
    fit: "contain",
  },
  "khaneh-mod-setareh": {
    src: "https://www.dropbox.com/scl/fi/aauapjumfqco4xyrk75w4/file_0000000022b4920a9aed7e4fd7c37322.png?rlkey=d0ml58kezanv5vvg128tom76c&raw=1",
    alt: "Khaneh Mod Setareh fashion storefront visual",
    treatment: "sage",
    accent: "#84cc16",
    kicker: "FASHION / BRAND WORLD",
    note: "A visual identity explored across a digital fashion storefront.",
    fit: "contain",
  },
  moodbean: {
    src: "/assets/portfolio/coffee-1.webp",
    alt: "Coffee Rituals visual",
    treatment: "olive",
    accent: "#fbbf24",
    kicker: "COFFEE RITUALS",
    note: "A sensory visual story from the coffee bean to the final espresso.",
    fit: "cover",
  },
  "turquoise-jewelry-set": {
    src: "https://www.dropbox.com/scl/fi/xu02n0326lzvadfh33fp6/final_carousel_slide_2_profile.jpg?rlkey=4pt5kfu7ajf95ni41a1une5i8&raw=1",
    alt: "Turquoise jewelry set on model",
    treatment: "sage",
    accent: "#3b82f6",
    kicker: "OBJECT / IMAGE-MAKING",
    note: "An AI-led jewelry concept developed through product and model imagery.",
    fit: "contain",
  },
  "turkish-coffee-packaging": {
    src: "https://www.dropbox.com/scl/fi/kvfuw5kdovtngybol6ia0/lv_0_20260919130442.jpg?rlkey=h11cbdjbe82q6ztuygi7zq91g&raw=1",
    alt: "Turkish coffee packaging concept",
    treatment: "olive",
    accent: "#d97706",
    kicker: "PACKAGING SYSTEM",
    note: "A three-roast packaging family held together by one visual language.",
    fit: "contain",
  },
  nikmehr: {
    src: "/assets/portfolio/nikmehr-v2.webp",
    alt: "Nikmehr social content publishing visual",
    treatment: "emerald",
    accent: "#10b981",
    kicker: "CONTENT / PUBLISHING",
    note: "Content coordination and publishing across social channels.",
    fit: "contain",
  },
  "stillness-wellness-spaces": {
    src: "/assets/portfolio/stillness-2.webp",
    alt: "Stillness wellness space visual",
    treatment: "sage",
    accent: "#34d399",
    kicker: "SPACES / STILLNESS",
    note: "Quiet environments, natural materials and restorative atmosphere.",
    fit: "cover",
  },
  "parla-perfume-ad": {
    src: "https://www.dropbox.com/scl/fi/8y91i4ep19hykupkpg3tj/lv_0_20261119214004.jpg?rlkey=yfk7l4lwc8pnxis336n27rpoz&raw=1",
    alt: "Parla perfume campaign visual",
    treatment: "plum",
    accent: "#8b5cf6",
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
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState(true);
  const [lowPower, setLowPower] = useState(true);
  const [threeMode, setThreeMode] = useState<"off" | "lite" | "full">("off");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [openingProject, setOpeningProject] = useState<string | null>(null);
  const [returning, setReturning] = useState(false);
  const [ambientEnabled, setAmbientEnabled] = useState(false);
  const [effectsEnabled, setEffectsEnabled] = useState(false);
  const wallRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const ambientNodesRef = useRef<{ oscillators: OscillatorNode[]; gain: GainNode } | null>(null);
  const lastWheelRef = useRef(0);
  const hasRestoredIndexRef = useRef(false);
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
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const mobileDevice =
      window.matchMedia("(max-width: 700px)").matches ||
      /Android|iPhone|iPad/i.test(navigator.userAgent);
    const limitedHardware =
      (device.deviceMemory !== undefined && device.deviceMemory < 4) ||
      navigator.hardwareConcurrency < 4 ||
      Boolean(device.connection?.saveData);
    setLowPower(limitedHardware || mobileDevice);
    // Three.js runs everywhere except save-data / very weak devices:
    // full quality on desktop-class hardware, a lighter render on phones.
    if (device.connection?.saveData || navigator.hardwareConcurrency < 2) {
      setThreeMode("off");
    } else if (mobileDevice || limitedHardware) {
      setThreeMode("lite");
    } else {
      setThreeMode("full");
    }
  }, []);

  useEffect(() => {
    if (reducedMotion || threeMode === "off") return;
    if (document.querySelector('script[data-portfolio-three="true"]')) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/three-project-scene.js";
    script.dataset["portfolioThree"] = "true";
    script.dataset["threePixelRatio"] = threeMode === "lite" ? "1" : "1.5";
    document.head.appendChild(script);
  }, [reducedMotion, threeMode]);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = () => {
    const target = document.querySelector(".spatial-showcase__gallery");
    if (!target) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void (target as HTMLElement).requestFullscreen?.();
    }
  };

  useEffect(() => {
    try {
      const savedIndex = Number(sessionStorage.getItem("portfolio-active-index") ?? 0);
      if (Number.isInteger(savedIndex) && savedIndex >= 0 && savedIndex < slides.length) {
        setActive(savedIndex);
      }
      if (sessionStorage.getItem("portfolio-return-bloom") === "1") setReturning(true);
    } catch {
      // Session storage may be unavailable in private browsing.
    }
    hasRestoredIndexRef.current = true;
  }, [slides.length]);

  useEffect(() => {
    if (!hasRestoredIndexRef.current) return;
    try {
      sessionStorage.setItem("portfolio-active-index", String(active));
    } catch {
      // Session storage may be unavailable in private browsing.
    }
  }, [active]);

  useEffect(() => {
    if (!returning) return;
    try {
      sessionStorage.removeItem("portfolio-return-bloom");
    } catch {
      // Ignore storage restrictions; the gallery still renders normally.
    }
    const timer = window.setTimeout(() => setReturning(false), 1250);
    return () => window.clearTimeout(timer);
  }, [returning]);

  useEffect(() => {
    return () => {
      ambientNodesRef.current?.oscillators.forEach((oscillator) => oscillator.stop());
      ambientNodesRef.current?.gain.disconnect();
      audioContextRef.current?.close();
    };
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
  const openProject = (projectId: string) => {
    if (openingProject) return;
    setPaused(true);
    setOpeningProject(projectId);
    window.setTimeout(() => {
      window.location.href = `/work/${projectId}`;
    }, 980);
  };
  const getAudioContext = () => {
    if (!audioContextRef.current) {
      const AudioContextConstructor = window.AudioContext;
      if (!AudioContextConstructor) return null;
      audioContextRef.current = new AudioContextConstructor();
    }
    return audioContextRef.current;
  };
  const playSoftClick = () => {
    if (!effectsEnabled) return;
    const context = getAudioContext();
    if (!context) return;
    void context.resume();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(640, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(390, context.currentTime + 0.055);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.035, context.currentTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.085);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.09);
  };
  const toggleAmbient = () => {
    const context = getAudioContext();
    if (!context) return;
    void context.resume();
    if (ambientNodesRef.current) {
      const nodes = ambientNodesRef.current;
      nodes.gain.gain.setTargetAtTime(0.0001, context.currentTime, 0.18);
      window.setTimeout(() => nodes.oscillators.forEach((oscillator) => oscillator.stop()), 900);
      ambientNodesRef.current = null;
      setAmbientEnabled(false);
      return;
    }
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.setTargetAtTime(0.012, context.currentTime, 0.8);
    gain.connect(context.destination);
    const oscillators = [174, 220, 261.63].map((frequency, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      const partialGain = context.createGain();
      partialGain.gain.value = index === 0 ? 0.5 : 0.18;
      oscillator.connect(partialGain);
      partialGain.connect(gain);
      oscillator.start();
      return oscillator;
    });
    ambientNodesRef.current = { oscillators, gain };
    setAmbientEnabled(true);
  };
  const onGalleryWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) < Math.abs(event.deltaY) && !event.shiftKey) return;
    const now = Date.now();
    if (now - lastWheelRef.current < 560) return;
    lastWheelRef.current = now;
    setPaused(true);
    playSoftClick();
    move(event.deltaX + (event.shiftKey ? event.deltaY : 0) > 0 ? 1 : -1);
  };
  const panelOffsets = [-2, -1, 0, 1, 2];
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    setPaused(true);
    pointerRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      last: event.clientX,
      velocity: 0,
      axis: "x",
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      const bounds = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--cursor-x", `${event.clientX - bounds.left}px`);
      event.currentTarget.style.setProperty("--cursor-y", `${event.clientY - bounds.top}px`);
    }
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
      data-opening={openingProject ? "true" : undefined}
      data-returning={returning ? "true" : undefined}
      data-performance={threeMode === "full" ? "full" : "lite"}
      style={{ "--showcase-accent": visual.accent } as CSSProperties}
    >
      <div className="spatial-showcase__topline">
        <span>
          SETAREH RAHIMI <i aria-hidden="true">✳</i> CREATIVE PORTFOLIO
        </span>
        <span>SELECTED WORLDS / {String(slides.length).padStart(2, "0")} PROJECTS</span>
      </div>

      <div
        className={`spatial-showcase__gallery ${hovered ? "has-custom-cursor" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onGalleryWheel}
      >
        <div
          className="spatial-showcase__ambient spatial-showcase__ambient--one"
          aria-hidden="true"
        />
        <div
          className="spatial-showcase__ambient spatial-showcase__ambient--two"
          aria-hidden="true"
        />
        <div className="spatial-showcase__cursor" aria-hidden="true">
          <span className="spatial-showcase__cursor-mark">A</span>
          <span className="spatial-showcase__cursor-label">
            VIEW <ArrowUpRight size={12} />
          </span>
        </div>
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
                className={`spatial-panel ${selected ? "spatial-panel--active" : ""} ${openingProject === project.id ? "spatial-panel--opening" : ""} spatial-panel--offset-${offset}`}
                key={`${project.id}-${offset}`}
                type="button"
                style={{ "--panel-ratio": ratio, "--panel-accent": item.accent } as CSSProperties}
                aria-label={selected ? `Open ${project.title}` : `Show ${project.title}`}
                aria-current={selected ? "true" : undefined}
                onClick={() => {
                  if (suppressClick.current) return;
                  playSoftClick();
                  if (selected) openProject(project.id);
                  else {
                    setPaused(true);
                    setActive(index);
                  }
                }}
              >
                <span className="spatial-panel__image">
                  {failedMedia[project.id] ? (
                    <div className="spatial-panel__media-fallback">
                      {item.poster && <img src={item.poster} alt="" />}
                      <span>{project.title}</span>
                    </div>
                  ) : item.type === "video" ? (
                    <video
                      src={item.src}
                      poster={item.poster}
                      muted
                      loop
                      playsInline
                      autoPlay={selected && !reducedMotion}
                      preload={selected ? "metadata" : "none"}
                      onLoadedMetadata={(event) =>
                        setRatio(
                          project.id,
                          event.currentTarget.videoWidth,
                          event.currentTarget.videoHeight,
                        )
                      }
                      onError={() =>
                        setFailedMedia((previous) => ({ ...previous, [project.id]: true }))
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
                      onError={() =>
                        setFailedMedia((previous) => ({ ...previous, [project.id]: true }))
                      }
                    />
                  )}
                </span>
                {selected && !reducedMotion && threeMode !== "off" && (
                  <canvas
                    className="spatial-panel__three"
                    data-three-project={project.id}
                    data-three-color={item.accent}
                    data-three-shape={
                      project.id === "astree-emerald-hour"
                        ? "crystal"
                        : project.id === "turquoise-jewelry-set"
                          ? "ring"
                          : project.id === "stillness-wellness-spaces"
                            ? "petal"
                            : project.id === "sayeh-character-design"
                              ? "orb"
                              : project.id === "parla-perfume-ad"
                                ? "ribbon"
                                : project.id === "setare-fashion-house-film"
                                  ? "silk"
                                  : project.id === "khaneh-shalvar"
                                    ? "vessel"
                                    : project.id === "khaneh-mod-setareh"
                                      ? "shell"
                                      : project.id === "moodbean"
                                        ? "coffee"
                                        : "cup"
                    }
                    aria-hidden="true"
                  />
                )}
                <span className="spatial-panel__wing" aria-hidden="true">
                  <svg viewBox="0 0 400 300" preserveAspectRatio="none" focusable="false">
                    <defs>
                      <pattern
                        id={`wing-veins-${project.id}-${offset}`}
                        width="46"
                        height="34"
                        patternUnits="userSpaceOnUse"
                        patternTransform="rotate(24)"
                      >
                        <path
                          d="M0 17H46"
                          stroke="rgba(255,255,255,.5)"
                          strokeWidth="1.1"
                          fill="none"
                        />
                        <path
                          d="M8 0C14 11 14 23 8 34M24 0C30 11 30 23 24 34M40 0C46 11 46 23 40 34"
                          stroke="rgba(255,255,255,.34)"
                          strokeWidth=".8"
                          fill="none"
                        />
                      </pattern>
                      <linearGradient
                        id={`wing-sheen-${project.id}-${offset}`}
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#ffffff" stopOpacity=".34" />
                        <stop offset="38%" stopColor="#a7e8c5" stopOpacity=".12" />
                        <stop offset="72%" stopColor="#f472b6" stopOpacity=".1" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity=".22" />
                      </linearGradient>
                    </defs>
                    <rect
                      width="400"
                      height="300"
                      fill={`url(#wing-sheen-${project.id}-${offset})`}
                    />
                    <rect
                      width="400"
                      height="300"
                      fill={`url(#wing-veins-${project.id}-${offset})`}
                    />
                  </svg>
                </span>
                <span className="spatial-panel__glass" aria-hidden="true" />
                <span className="spatial-panel__label">
                  <small>{item.kicker}</small>
                  <strong>{project.title}</strong>
                </span>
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

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Project {active + 1} of {slides.length}: {current.title}
      </p>
      <div className="spatial-showcase__details">
        <div>
          <p className="spatial-showcase__kicker">
            {visual.kicker}{" "}
            <span>
              — {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </p>
          <h2>{current.title}</h2>
        </div>
        <a
          href={`/work/${current.id}`}
          onClick={(event) => {
            event.preventDefault();
            playSoftClick();
            openProject(current.id);
          }}
        >
          EXPLORE PROJECT <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="spatial-showcase__controls">
        <button
          type="button"
          onClick={() => {
            playSoftClick();
            setPaused(true);
            move(-1);
          }}
          aria-label="Previous project"
          className="spatial-showcase__arrow"
        >
          <ArrowLeft />
        </button>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Resume automatic gallery" : "Pause automatic gallery"}
          disabled={reducedMotion}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <div className="spatial-showcase__dots" role="tablist" aria-label="Choose project">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Go to project ${index + 1}: ${slide.title}`}
              className={index === active ? "is-active" : ""}
              onClick={() => {
                playSoftClick();
                setPaused(true);
                setActive(index);
              }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            playSoftClick();
            setPaused(true);
            move(1);
          }}
          aria-label="Next project"
          className="spatial-showcase__arrow"
        >
          <ArrowRight />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen gallery" : "View gallery in fullscreen"}
          aria-pressed={isFullscreen}
        >
          {isFullscreen ? <Minimize2 /> : <Maximize2 />}
        </button>
        <div className="spatial-showcase__sound-controls" aria-label="Sound controls">
          <button
            type="button"
            onClick={toggleAmbient}
            aria-pressed={ambientEnabled}
            aria-label={ambientEnabled ? "Turn ambient sound off" : "Turn ambient sound on"}
          >
            {ambientEnabled ? <Volume2 /> : <VolumeX />}
            <span>AMBIENT</span>
          </button>
          <button
            type="button"
            onClick={() => setEffectsEnabled((value) => !value)}
            aria-pressed={effectsEnabled}
            aria-label={
              effectsEnabled ? "Turn interaction sounds off" : "Turn interaction sounds on"
            }
          >
            {effectsEnabled ? <Volume2 /> : <VolumeX />}
            <span>INTERACTION</span>
          </button>
        </div>
      </div>

      <style>{`
        .spatial-showcase{position:relative;width:min(100%,1840px);margin:clamp(1.5rem,3vw,3rem) auto;padding:clamp(.35rem,1vw,1rem) clamp(.35rem,1.5vw,1.5rem) 1.5rem;color:var(--foreground,#101613);isolation:isolate}
        .spatial-showcase__topline{display:flex;justify-content:space-between;gap:1rem;margin:0 auto .25rem;max-width:1740px;color:color-mix(in srgb,var(--foreground,#101613) 58%,transparent);font:600 .61rem/1.5 var(--font-mono);letter-spacing:.14em}
        .spatial-showcase__topline i{color:var(--showcase-accent);font-style:normal;padding:0 .4rem}
        .spatial-showcase__gallery{height:clamp(680px,72vw,1040px);position:relative;overflow:hidden;isolation:isolate;perspective:2200px;background:radial-gradient(ellipse at 50% 72%,rgba(255,255,255,.7),transparent 42%);touch-action:pan-y;user-select:none;-webkit-user-select:none}
        .spatial-panel__three{position:absolute;z-index:4;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;filter:drop-shadow(0 22px 28px rgba(16,22,19,.2));transition:opacity .5s ease}
        .spatial-panel__three[data-ready="true"]{opacity:.85}
        .spatial-panel--active:has(.spatial-panel__three[data-ready="true"]){overflow:hidden}
        .spatial-panel--active:has(.spatial-panel__three[data-ready="true"]) .spatial-panel__image{opacity:1}
        .spatial-panel--active:has(.spatial-panel__three[data-ready="true"]) .spatial-panel__glass,
        .spatial-panel--active:has(.spatial-panel__three[data-ready="true"]) .spatial-panel__petal,
        .spatial-panel--active:has(.spatial-panel__three[data-ready="true"]) .spatial-panel__label{opacity:1}
        .spatial-showcase__gallery:has(.spatial-panel__three[data-ready="true"]) .spatial-panel:not(.spatial-panel--active){opacity:.45}
        @media (prefers-reduced-motion:reduce){.spatial-panel__three{display:none!important;transition:none!important}}
        .spatial-showcase__gallery:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 44%,color-mix(in srgb,var(--showcase-accent) 13%,transparent),transparent 62%);pointer-events:none}.spatial-showcase__gallery:after{content:"";position:absolute;left:12%;right:12%;bottom:3%;height:19%;border:1px solid rgba(255,255,255,.46);border-radius:50%;background:radial-gradient(ellipse at 50% 20%,rgba(255,255,255,.42),rgba(255,255,255,.04) 58%,transparent 72%);box-shadow:0 28px 55px rgba(16,22,19,.09);transform:rotateX(68deg);pointer-events:none}
        .spatial-showcase__ambient{position:absolute;width:28vw;height:28vw;max-width:480px;max-height:480px;border-radius:50%;filter:blur(100px);opacity:.09;pointer-events:none}
        .spatial-showcase__ambient--one{background:var(--showcase-accent);left:13%;top:10%}
        .spatial-showcase__ambient--two{background:var(--purple-lilac,#a78bfa);right:9%;bottom:4%;opacity:.07}
        .spatial-showcase__wall{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform-style:preserve-3d;--drag-x:0px;--drag-y:0px}
        .spatial-showcase__wall.is-dragging .spatial-panel{transition:none}
        .spatial-panel{position:absolute;top:50%;left:50%;width:min(48vw,calc(78vh * var(--panel-ratio)));height:auto;aspect-ratio:var(--panel-ratio);max-height:78vh;padding:0;border:1px solid color-mix(in srgb,var(--panel-accent) 46%,rgba(255,255,255,.9));border-radius:clamp(16px,1.7vw,28px);overflow:hidden;background:color-mix(in srgb,var(--panel-accent) 10%,rgba(255,255,255,.24));box-shadow:0 32px 95px rgba(16,22,19,.2),inset 0 0 0 1px rgba(255,255,255,.36),inset 0 0 38px rgba(255,255,255,.08);cursor:grab;transform-style:preserve-3d;transition:transform 380ms cubic-bezier(.16,1,.3,1),opacity 300ms ease;backface-visibility:hidden;-webkit-tap-highlight-color:transparent}
        .spatial-panel:active{cursor:grabbing}
        .spatial-panel--active{z-index:4;transform:translate(calc(-50% + var(--drag-x)),calc(-50% + var(--drag-y))) translateZ(155px) scale(1.045);opacity:1;filter:none;box-shadow:0 30px 90px rgba(16,22,19,.17),0 0 0 1px color-mix(in srgb,var(--panel-accent) 35%,transparent),inset 0 0 30px color-mix(in srgb,var(--panel-accent) 9%,transparent)}
        .spatial-panel--offset-1{z-index:3;transform:translate(calc(-50% + 83% + var(--drag-x)),calc(-50% + var(--drag-y))) rotateY(-29deg) translateZ(-115px) scale(.82);opacity:.88;filter:saturate(.95) brightness(.97)}
        .spatial-panel--offset-2{z-index:2;transform:translate(calc(-50% + 158% + var(--drag-x)),calc(-50% + var(--drag-y))) rotateY(-43deg) translateZ(-245px) scale(.68);opacity:.58;filter:saturate(.9) brightness(.94)}
        .spatial-panel--offset--1{z-index:3;transform:translate(calc(-50% - 83% + var(--drag-x)),calc(-50% + var(--drag-y))) rotateY(29deg) translateZ(-115px) scale(.82);opacity:.88;filter:saturate(.95) brightness(.97)}
        .spatial-panel--offset--2{z-index:2;transform:translate(calc(-50% - 158% + var(--drag-x)),calc(-50% + var(--drag-y))) rotateY(43deg) translateZ(-245px) scale(.68);opacity:.58;filter:saturate(.9) brightness(.94)}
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
        .spatial-showcase__controls .spatial-showcase__arrow{width:52px;height:52px;background:#101613;color:#fff7ea;border-color:#101613;box-shadow:0 4px 0 #db2777}
        .spatial-showcase__controls .spatial-showcase__arrow:hover{background:#db2777;box-shadow:0 4px 0 #101613}
        .spatial-showcase__controls .spatial-showcase__arrow svg{width:20px;height:20px}
        .spatial-showcase__dots{display:flex;align-items:center;gap:.35rem}
        .spatial-showcase__dots button{display:grid;place-items:center;width:38px;height:38px;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--foreground,#101613) 35%,transparent);background:transparent;color:color-mix(in srgb,var(--foreground,#101613) 65%,transparent);font:700 .62rem var(--font-mono);letter-spacing:.05em;cursor:pointer;transition:all .22s ease;box-shadow:none}
        .spatial-showcase__dots button:hover{border-color:#101613;color:#101613;transform:translateY(-2px)}
        .spatial-showcase__dots button.is-active{background:#101613;color:#a3e635;border-color:#101613;box-shadow:0 3px 0 #db2777;transform:scale(1.08)}
        .spatial-showcase__dots button:focus-visible{outline:2px solid #db2777;outline-offset:2px}
        @media(max-width:700px){
          .spatial-showcase{padding:.35rem 0 .8rem;margin:.8rem auto}
          .spatial-showcase__topline{font-size:.46rem;letter-spacing:.07em;margin:0 .6rem .25rem}
          .spatial-showcase__gallery{height:clamp(650px,170vw,850px);perspective:1450px;touch-action:pan-y}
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
