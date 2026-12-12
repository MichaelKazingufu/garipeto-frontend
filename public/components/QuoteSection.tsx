import ImagePanel from "./ImagePanel";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function QuoteSection() {
  return (
    <section className="quote-section">
      <div className="section-wrap">
        <SectionHeading eyebrow="Lawyer quote" title="Legal victory starts here" align="center" />
        <div className="quote-grid">
          <Reveal className="quote-photo">
            <ImagePanel
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1100&q=85"
              alt="Two lawyers reviewing a case together"
            />
          </Reveal>
          <Reveal className="quote-card" delay={120}>
            <span className="quote-card__mark" aria-hidden="true">
              “
            </span>
            <p>
              Navigating the complexities of divorce law requires a compassionate
              advocate who understands your unique situation. Our dedicated
              lawyers are here to guide you through the process and help you
              achieve a fresh start.
            </p>
            <footer>
              <span
                className="quote-card__avatar"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80)",
                }}
              />
              <span>
                <strong>Julien Bertrand</strong>
                <small>Partner, Moreau & Partners</small>
              </span>
            </footer>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
