"use client";

import { FormEvent, useState } from "react";
import ImagePanel from "./ImagePanel";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function ContactSection({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section className={`contact-section ${compact ? "contact-section--compact" : ""}`} id="contact">
      <div className="section-wrap contact-grid">
        <Reveal>
          <SectionHeading
            eyebrow="Contact us"
            title="Get in touch with us"
            description="We understand that every divorce case is unique and personal. If you’re ready to take the next step or simply have questions, write to us."
          />
          {sent ? (
            <p className="lede">Thank you. Your message is ready for the team to review.</p>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <input required aria-label="First name" placeholder="First name" />
              <input required aria-label="Last name" placeholder="Last name" />
              <input required type="email" aria-label="Email address" placeholder="Email address" />
              <input aria-label="Phone number" placeholder="Phone number" />
              <select className="full" aria-label="Service type" defaultValue="">
                <option value="" disabled>
                  Service type
                </option>
                <option>Family law</option>
                <option>Divorce consultation</option>
                <option>Child custody & support</option>
                <option>Property division</option>
                <option>Business law</option>
              </select>
              <textarea className="full" required aria-label="Message" placeholder="How can we help you?" />
              <button className="button button--gold" type="submit">
                Submit now <span>→</span>
              </button>
            </form>
          )}
        </Reveal>
        <Reveal className="contact-image" delay={140}>
          <ImagePanel
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1100&q=85"
            alt="Lawyer speaking on the phone while working at a laptop"
          />
        </Reveal>
      </div>
    </section>
  );
}
