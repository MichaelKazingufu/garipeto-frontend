import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    number: "01",
    title: "Investigation",
    text: "We gather the facts, documents, and pressure points so the strategy starts from a complete picture.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M8 24V10l8-5 8 5v14" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 24v-8h8v8" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="16" cy="14" r="2" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Legal representation",
    text: "A named partner leads the file, appears where needed, and keeps you close to every meaningful step.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M6 24h20M16 6v14M10 12h12" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 12c0 5 3.5 8 8 10 4.5-2 8-5 8-10" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Compliance & solution",
    text: "We close with a durable outcome—settlement, judgment, or plan—and explain what comes next.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M8 18 14 24 24 10" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
];

export default function ProcessSection() {
  return (
    <section className="process-section">
      <div className="section-wrap">
        <SectionHeading eyebrow="How it works" title="Support in every case" align="center" />
        <div className="process-grid">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 110}>
              <article className="process-card">
                <div className="process-card__icon">{step.icon}</div>
                <span className="process-card__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
