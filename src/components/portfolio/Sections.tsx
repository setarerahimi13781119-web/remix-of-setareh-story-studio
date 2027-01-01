import { useState } from "react";
import { about, capabilities, experience, profile } from "@/data/portfolio";
import { CinematicShowcase } from "./CinematicShowcase";
import { Reveal, SectionHead } from "./shared";

const contactQrRows = [
  "11111110110000101010001111111",
  "10000010100000000001001000001",
  "10111010111111111010101011101",
  "10111010001100100101101011101",
  "10111010111101101011001011101",
  "10000010000111101110001000001",
  "11111110101010101010101111111",
  "00000000000010100000000000000",
  "10011111101011110101010010111",
  "01100001010010110111010110110",
  "00010011101000111000110010100",
  "01111001100000101100100111001",
  "00000111011111111011001100001",
  "00001000100010011110001111111",
  "10000110111010111101001010101",
  "11101001001001110011111110101",
  "10100011010100000000000001000",
  "10101101010100011101100010110",
  "11100010100111111001010011001",
  "11010100010001001010000111100",
  "11101111001111001100111111110",
  "00000000110001010010100011000",
  "11111110110011011101101011000",
  "10000010111011000101100010011",
  "10111010101101011001111111001",
  "10111010110111111001100000001",
  "10111010011010110111010110111",
  "10000010000010011011010101101",
  "11111110101011110001100111000",
] as const;

export function Work() {
  return (
    <section aria-labelledby="work" className="mx-auto max-w-7xl px-5 pb-28 md:px-10">
      <SectionHead index="01" title="Selected Work" id="work" />
      <CinematicShowcase />
    </section>
  );
}

export function Capabilities() {
  return (
    <section
      aria-labelledby="capabilities"
      className="pm-capabilities mx-auto max-w-7xl px-5 pb-28 md:px-10"
    >
      <SectionHead index="02" title="Areas of focus" id="capabilities" />
      <div className="pm-capabilities-intro">
        <p className="pm-section-kicker">WHAT I BRING TO THE PROCESS</p>
        <p className="pm-persian-note" lang="fa" dir="rtl">
          آنچه به فرایند خلاقیت اضافه می‌کنم
        </p>
        <div>
          <h3>{profile.headline}</h3>
          <p>{profile.intro}</p>
        </div>
      </div>
      <ol className="pm-capability-list">
        {capabilities.map((c, i) => (
          <li key={c.name}>
            <Reveal>
              <article className="pm-capability-row">
                <span className="pm-capability-number">{String(i + 1).padStart(2, "0")}</span>
                <div className="pm-capability-heading">
                  <h3>{c.name}</h3>
                  <p className="pm-persian-title" lang="fa" dir="rtl">
                    {
                      [
                        "ایده‌پردازی خلاق و هدایت هنری",
                        "خلق تصویر با کمک هوش مصنوعی",
                        "تولید و پرداخت نهایی آثار",
                      ][i]
                    }
                  </p>
                </div>
                <p>{c.note}</p>
                <span className="pm-capability-mark" aria-hidden="true">
                  ↗
                </span>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Experience() {
  return (
    <section
      aria-labelledby="experience"
      className="pm-experience mx-auto max-w-7xl px-5 pb-28 md:px-10"
    >
      <SectionHead index="03" title="Experience" id="experience" />
      <div className="pm-experience-list">
        {experience.map((e, i) => (
          <Reveal key={e.org}>
            <article className="pm-experience-item">
              <div className="pm-experience-meta">
                <span className="pm-experience-number">{String(i + 1).padStart(2, "0")}</span>
                <p>{e.period}</p>
              </div>
              <div className="pm-experience-content">
                <p className="pm-experience-org">{e.org}</p>
                <h3>{e.role}</h3>
                <p className="pm-experience-description">{e.description}</p>
                <p className="pm-persian-description" lang="fa" dir="rtl">
                  {i === 0
                    ? "هماهنگی و انتشار پست‌ها و استوری‌ها برای صفحات جناب‌خان و ۱۰۰۱ در تیم محتوا."
                    : "پیگیری سفارش‌ها و امور روزانه، ارتباط با مخاطبان و کمک به روند اجرایی نشر."}
                </p>
                {i === 0 && (
                  <a
                    href="/work/nikmehr"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-foreground"
                  >
                    View selected publishing samples ↗
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section aria-labelledby="about" className="pm-about mx-auto max-w-7xl px-5 pb-28 md:px-10">
      <SectionHead index="04" title="About" id="about" />
      <Reveal>
        <div className="pm-about-layout">
          <div className="pm-about-statement">
            <p className="pm-section-kicker">A LITTLE ABOUT MY APPROACH</p>
            <p>{about.bio}</p>
            <p className="pm-persian-about" lang="fa" dir="rtl">
              تجربه در پشتیبانی تولید محتوای رسانه‌ای و هماهنگی امور اجرایی نشر؛ با رویکردی منظم در
              پیگیری کارها و ارتباط با مخاطب.
            </p>
          </div>
          <div className="pm-about-details">
            <div className="pm-about-detail">
              <span className="pm-section-kicker">EDUCATION</span>
              <p className="pm-about-detail-title">{about.education.degree}</p>
              <p>{about.education.school}</p>
              <p>
                {about.education.period} · {about.education.gpa}
              </p>
            </div>
            <div className="pm-about-detail">
              <span className="pm-section-kicker">LANGUAGES</span>
              {about.languages.map((l) => (
                <p className="pm-language" key={l.name}>
                  <span>{l.name}</span>
                  <span>{l.level}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — mailto link remains */
    }
  };
  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="pm-contact bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <p className="eyebrow text-primary-foreground/60">§ 05 — Contact</p>
        <p className="pm-contact-persian" lang="fa" dir="rtl">
          برای شروع یک همکاری خلاقانه
        </p>
        <h2
          id="contact-title"
          className="mt-6 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.9] tracking-tight"
        >
          Let’s talk about <em>your story</em>.
        </h2>
        <div className="mt-12 flex flex-col gap-4 border-t border-primary-foreground/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`mailto:${profile.email}`}
            className="link-underline break-all font-display text-2xl md:text-4xl"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="self-start inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-white/70 to-emerald-100/20 px-5 py-2 text-sm font-medium text-primary shadow-[0_8px_22px_rgba(0,0,0,.12),inset_0_1px_0_rgba(255,255,255,.3)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {copied ? "Copied ✓" : "Copy email"}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? "Email copied to clipboard" : ""}
          </span>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            LinkedIn ↗
          </a>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="link-underline">
            CV on JobVision ↗
          </a>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <figure className="flex items-center gap-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-3">
            <svg
              viewBox="-4 -4 37 37"
              role="img"
              aria-label="QR code linking to the official portfolio website"
              className="size-24 rounded-lg bg-white p-1"
            >
              <rect x="-4" y="-4" width="37" height="37" fill="#ffffff" />
              {contactQrRows.map((row, y) =>
                row
                  .split("")
                  .map((cell, x) =>
                    cell === "1" ? (
                      <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#102b21" />
                    ) : null,
                  ),
              )}
            </svg>
            <figcaption className="max-w-36 text-xs leading-relaxed text-primary-foreground/80">
              <span className="block font-semibold text-primary-foreground">Scan to visit</span>
              <span lang="fa" dir="rtl" className="font-persian mt-1 block text-right">
                برای مشاهدهٔ پورتفولیو اسکن کنید
              </span>
            </figcaption>
          </figure>
        </div>
        <div className="mt-20 flex flex-wrap justify-between gap-4 eyebrow text-primary-foreground/60">
          <span>© {new Date().getFullYear()} Setareh Rahimi</span>
          <a href="#top" className="link-underline">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
