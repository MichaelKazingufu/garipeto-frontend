"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { practiceAreas } from "@/lib/firm";
import ImagePanel from "./ImagePanel";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function PracticeAreasSection() {
  const [index, setIndex] = useState(0);
  const visible = useMemo(() => {
    const items = [...practiceAreas, ...practiceAreas];
    return items.slice(index, index + 3);
  }, [index]);

  const previous = () =>
    setIndex((value) => (value === 0 ? practiceAreas.length - 1 : value - 1));
  const next = () => setIndex((value) => (value + 1) % practiceAreas.length);

  return (
    <section className="practice-section" id="practice">
      <div className="section-wrap">
        <div className="practice-top">
          <SectionHeading
            eyebrow="Our practice areas"
            title="Experienced divorce lawyers by your side"
          />
          <div className="carousel-arrows">
            <button type="button" aria-label="Previous practice" onClick={previous}>
              ←
            </button>
            <button type="button" aria-label="Next practice" onClick={next}>
              →
            </button>
          </div>
        </div>
        <div className="practice-cards">
          {visible.map((area, cardIndex) => (
            <Reveal key={`${area.slug}-${index}-${cardIndex}`} delay={cardIndex * 80}>
              <Link href={`/practice-areas/${area.slug}`} className="practice-card">
                <ImagePanel src={area.image} alt={area.title} />
                <div className="practice-card__label">
                  <span className="practice-card__icon" aria-hidden="true">
                    ⌂
                  </span>
                  <h3>{area.title}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
