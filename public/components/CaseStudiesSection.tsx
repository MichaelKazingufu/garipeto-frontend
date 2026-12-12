import Link from "next/link";
import { caseStudies } from "@/lib/firm";
import ImagePanel from "./ImagePanel";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function CaseStudiesSection() {
  return (
    <section className="cases-section">
      <div className="section-wrap">
        <SectionHeading title="Featured case studies" align="center" />
        <div className="cases-grid">
          {caseStudies.map((item, index) => (
            <Reveal key={item.title} delay={index * 100}>
              <article className="case-card">
                <div className="case-card__image">
                  <ImagePanel src={item.image} alt={item.title} />
                </div>
                <div className="case-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Link href="/contact" className="text-link">
                    Read more <span>→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
