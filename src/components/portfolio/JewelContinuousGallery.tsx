'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import styles from './JewelContinuousGallery.module.css';

export type JewelSlide = {
  src: string;
  alt: string;
  chapter?: string;
};

type JewelContinuousGalleryProps = {
  slides: JewelSlide[];
  label?: string;
};

const pad = (value: number) => String(value).padStart(2, '0');

export default function JewelContinuousGallery({
  slides,
  label = 'THE JEWEL EDIT',
}: JewelContinuousGalleryProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLLIElement | null>>([]);
  const frameRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveSlide = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport || frameRef.current !== null) return;

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      const viewportLeft = viewport.getBoundingClientRect().left;
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      slideRefs.current.forEach((slide, index) => {
        if (!slide) return;

        const distance = Math.abs(
          slide.getBoundingClientRect().left - viewportLeft
        );

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      setActiveIndex((current) =>
        current === nearestIndex ? current : nearestIndex
      );
    });
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    viewport.addEventListener('scroll', updateActiveSlide, { passive: true });
    window.addEventListener('resize', updateActiveSlide, { passive: true });
    updateActiveSlide();

    return () => {
      viewport.removeEventListener('scroll', updateActiveSlide);
      window.removeEventListener('resize', updateActiveSlide);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [updateActiveSlide]);

  const goToSlide = useCallback((index: number) => {
    const viewport = viewportRef.current;
    const target = slideRefs.current[index];
    if (!viewport || !target) return;

    const left =
      viewport.scrollLeft +
      target.getBoundingClientRect().left -
      viewport.getBoundingClientRect().left;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    viewport.scrollTo({
      left: Math.max(0, left),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(Math.min(slides.length - 1, activeIndex + 1));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(Math.max(0, activeIndex - 1));
      } else if (event.key === 'Home') {
        event.preventDefault();
        goToSlide(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToSlide(slides.length - 1);
      }
    },
    [activeIndex, goToSlide, slides.length]
  );

  if (slides.length === 0) return null;

  const safeActiveIndex = Math.min(Math.max(activeIndex, 0), slides.length - 1);
  const activeSlide = slides[safeActiveIndex];
  const activeChapter = activeSlide?.chapter?.trim() || 'Editorial sequence';
  const progress = ((safeActiveIndex + 1) / slides.length) * 100;

  return (
    <section
      className={styles["gallery"]}
      data-chapter={activeChapter.toLowerCase()}
      aria-label={`${label} image gallery`}
    >
      <div className={styles["topline"]}>
        <span className={styles["chapter"]}>
          {activeChapter}
        </span>
        <span className={styles["mode"]}>Continuous spread</span>
      </div>

      <p className={styles["hint"]}>
        {slides.length} فریم · برای دیدن ادامه، افقی بکشید یا از فلش‌ها استفاده کنید
      </p>

      <div
        ref={viewportRef}
        className={styles["viewport"]}
        role="region"
        aria-label={`${label}, ${slides.length} frames. Swipe horizontally to explore.`}
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <ol className={styles["track"]}>
          {slides.map((slide, index) => (
            <li
              className={styles["frame"]}
              key={`${slide.src}-${index}`}
              ref={(node) => {
                slideRefs.current[index] = node;
              }}
              aria-label={`Frame ${index + 1} of ${slides.length}`}
            >
              <img
                className={styles["image"]}
                src={slide.src}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
              />
            </li>
          ))}
        </ol>
      </div>

      <div className={styles["controls"]}>
        <button
          className={styles["arrow"]}
          type="button"
          aria-label="Previous frame"
          onClick={() => goToSlide(Math.max(0, activeIndex - 1))}
          disabled={activeIndex === 0}
        >
          <span aria-hidden="true">←</span>
        </button>

        <span className={styles["counter"]} aria-live="polite" aria-atomic="true">
          {pad(activeIndex + 1)} <span aria-hidden="true">/</span>{' '}
          {pad(slides.length)}
        </span>

        <button
          className={styles["arrow"]}
          type="button"
          aria-label="Next frame"
          onClick={() =>
            goToSlide(Math.min(slides.length - 1, activeIndex + 1))
          }
          disabled={activeIndex === slides.length - 1}
        >
          <span aria-hidden="true">→</span>
        </button>

        <div className={styles["progressTrack"]} aria-hidden="true">
          <span
            className={styles["progressFill"]}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div
        className={styles["thumbnails"]}
        role="group"
        aria-label="پیش‌نمایش همهٔ اسلایدها"
      >
        {slides.map((slide, index) => (
          <button
            className={styles["thumbnail"]}
            key={`thumbnail-${slide.src}-${index}`}
            type="button"
            aria-label={`رفتن به اسلاید ${index + 1}`}
            aria-current={index === safeActiveIndex ? 'true' : undefined}
            onClick={() => goToSlide(index)}
          >
            <img src={slide.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>

    </section>
  );
}
