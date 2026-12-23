"use client";

import { useState } from "react";
import Image from "next/image";
import { TESTIMONIALS } from "@/data/portfolio";
import styles from "./TestimonialSlider.module.css";

function ArrowIcon({ direction }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.arrowIcon}
      viewBox="0 0 24 24"
      fill="none"
    >
      {direction === "previous" ? (
        <path d="M19 12H5m0 0 7 7m-7-7 7-7" />
      ) : (
        <path d="M5 12h14m0 0-7-7m7 7-7 7" />
      )}
    </svg>
  );
}

function StarIcon({ filled }) {
  return (
    <svg
      aria-hidden="true"
      className={filled ? styles.starFilled : styles.starEmpty}
      viewBox="0 0 24 24"
    >
      <path d="m12 2.8 2.8 5.7 6.3.9-4.55 4.43 1.08 6.27L12 17.14l-5.63 2.96 1.08-6.27L2.9 9.4l6.3-.9L12 2.8Z" />
    </svg>
  );
}

export default function TestimonialSlider({
  testimonials = TESTIMONIALS,
  heading = "Demo testimonials",
}) {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const orderedTestimonials = Array.from({ length: total }, (_, offset) => {
    const slideIndex = (index + offset) % total;
    return {
      testimonial: testimonials[slideIndex],
      slideIndex,
    };
  });

  const move = (offset) => {
    setIndex((currentIndex) => (currentIndex + offset + total) % total);
  };

  if (!total) return null;

  return (
    <section
      id="testimonials"
      className={styles.section}
      aria-labelledby="testimonial-heading"
    >
      <div className={styles.container}>
        <div className={styles.headingGroup}>
          <p
            className={`section-eyebrow text-[#C85A32] dark:text-[#E87A54] ${styles.eyebrow}`}
          >
            06 / TESTIMONIALS
          </p>
          <h3 id="testimonial-heading" className="section-title mt-3 text-3xl text-[#141413] dark:text-[#F4F1EA] sm:text-4xl">
            {heading}
          </h3>
        </div>

        <div className={`  ${styles.cards}`}>
          {orderedTestimonials.map(({ testimonial, slideIndex }) => (
            <article key={testimonial.id} className={styles.card}>


              <div className={styles.content} aria-live="polite">
                <div className={styles.avatarFrame}>
                  <Image
                    src={testimonial.photo}
                    alt={`Stock portrait for fictional demo client ${testimonial.name}`}
                    width={480}
                    height={480}
                    sizes="(max-width: 600px) 96px, 112px"
                    className={styles.avatar}
                  />
                </div>

                <h3 className={styles.name}>{testimonial.name}</h3>
                <p className={styles.title}>{testimonial.title}</p>

                {testimonial.rating && (
                  <div
                    className={styles.rating}
                    role="img"
                    aria-label={`${testimonial.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <StarIcon
                        key={starIndex}
                        filled={starIndex < testimonial.rating}
                      />
                    ))}
                  </div>
                )}

                <blockquote className={styles.review}>
                  <span className={styles.quoteMark} aria-hidden="true">
                    &ldquo;
                  </span>
                  {testimonial.review}
                  <span className={styles.quoteMark} aria-hidden="true">
                    &rdquo;
                  </span>
                </blockquote>

                {testimonial.signature && (
                  <p className={styles.signature}>{testimonial.signature}</p>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className={styles.controls}>
          <div className={styles.pagination} role="group" aria-label="Testimonial slides">
            {testimonials.map((testimonial, slideIndex) => (
              <button
                key={testimonial.id}
                type="button"
                aria-label={`Show testimonial ${slideIndex + 1}: ${testimonial.name}`}
                aria-pressed={slideIndex === index}
                onClick={() => setIndex(slideIndex)}
                className={`${styles.dot} ${
                  slideIndex === index ? styles.dotActive : ""
                }`}
              />
            ))}
          </div>

          <div className={styles.navigation}>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous testimonial"
              className={styles.arrowButton}
            >
              <ArrowIcon direction="previous" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next testimonial"
              className={styles.arrowButton}
            >
              <ArrowIcon direction="next" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
