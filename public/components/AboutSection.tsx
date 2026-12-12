import Link from "next/link";
import { attorneys } from "@/lib/firm";
import ImagePanel from "./ImagePanel";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const points = [
  "Legal expertise",
  "Paperwork & documentation",
  "Reduced stress",
  "Child custody and support",
];

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="section-wrap about-grid">
        <Reveal className="about-mosaic">
          <div className="about-mosaic__photo">
            <ImagePanel
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85"
              alt="Lawyer smiling while speaking on the phone"
            />
          </div>
          <div className="about-mosaic__photo">
            <ImagePanel
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=85"
              alt="Client reflecting during a difficult moment"
            />
          </div>
          <div className="about-experience">
            <strong>25+</strong>
            <span>Years of experience</span>
            <div className="avatar-stack avatar-stack--dark">
              {attorneys.slice(0, 3).map((person) => (
                <span
                  key={person.name}
                  className="avatar-stack__item"
                  style={{ backgroundImage: `url(${person.image})` }}
                />
              ))}
              <Link href="/attorneys" className="avatar-stack__more" aria-label="Meet the attorneys">
                +
              </Link>
            </div>
            <small>Divorce-satisfied clients</small>
          </div>
          <div className="about-mosaic__photo">
            <ImagePanel
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=85"
              alt="Couple sitting together on a sofa"
            />
          </div>
        </Reveal>

        <Reveal className="about-copy" delay={120}>
          <SectionHeading
            eyebrow="About us"
            title="Experienced divorce lawyers by your side"
            description="Our experienced divorce lawyers are not just legal professionals; they are your advocates, your confidants, and your partners through the next chapter."
          />
          <h3 className="about-benefits-title">Our best service benefits:</h3>
          <div className="about-points">
            {points.map((point) => (
              <div className="about-point" key={point}>
                {point}
              </div>
            ))}
          </div>
          <Link href="/contact" className="button button--gold">
            Speak with a lawyer <span>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
