import { useState } from "react";
import { about, capabilities, experience, profile } from "@/data/portfolio";
import { CinematicShowcase } from "./CinematicShowcase";
import { Reveal, SectionHead } from "./shared";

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
            onClick={copy}
            className="self-start border border-primary-foreground/40 px-4 py-2 text-sm transition-colors hover:bg-primary-foreground hover:text-primary"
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
