"use client";

import { useState } from "react";
import { testimonials } from "@/lib/firm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const visible = [0, 1].map((offset) => testimonials[(index + offset) % testimonials.length]);

  return (
    <section className="testimonial-section" id="testimonials">
      <div className="section-wrap">
        <div className="testimonial-heading">
          <SectionHeading eyebrow="Testimonials" title="Real stories, real results" />
          <div className="carousel-arrows">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setIndex((value) => (value === 0 ? testimonials.length - 1 : value - 1))}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setIndex((value) => (value + 1) % testimonials.length)}
            >
              →
            </button>
          </div>
        </div>
        <div className="testimonial-grid">
          {visible.map((item, cardIndex) => (
            <Reveal key={`${item.name}-${index}`} delay={cardIndex * 90}>
              <article className="testimonial-card">
                <div className="testimonial-card__stars" aria-label="5 stars">
                  ★★★★★
                </div>
                <blockquote>“{item.quote}”</blockquote>
                <footer>
                  <span
                    className="testimonial-avatar"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.date}</small>
                  </span>
                  <b aria-hidden="true">”</b>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="testimonial-dots">
          {testimonials.map((item, dotIndex) => (
            <button
              key={item.name}
              type="button"
              className={dotIndex === index ? "is-active" : ""}
              aria-label={`Show testimonials starting with ${item.name}`}
              onClick={() => setIndex(dotIndex)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
