import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => e?.isIntersecting && (setVisible(true), io.disconnect()),
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-visible={visible} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

export function SectionHead({ index, title, id }: { index: string; title: string; id: string }) {
  return (
    <div className="pm-section-head">
      <div className="pm-section-head__index" aria-hidden="true">
        <span>{index}</span>
        <i />
      </div>
      <div
        className={`pm-section-head__titles${title === "Selected Work" ? " pm-section-head__titles--selected" : ""}`}
      >
        <h2 id={id} className="pm-section-head__title">
          {title}
        </h2>
        <p className="pm-section-head__persian" lang="fa" dir="rtl">
          {(
            {
              "Selected Work": "نمونه‌کارهای منتخب",
              "Areas of focus": "حوزه‌های تمرکز",
              Experience: "تجربهٔ کاری",
              About: "دربارهٔ من",
            } as Record<string, string>
          )[title] ?? ""}
        </p>
      </div>
      <span className="pm-section-head__rule" aria-hidden="true" />
    </div>
  );
}
