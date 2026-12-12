import Link from "next/link";
import { attorneys } from "@/lib/firm";
import ImagePanel from "./ImagePanel";
import Sparkle from "./Sparkle";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero-kicker">Divorce legal solutions tailored to you</p>
          <div className="hero__legal-mark" aria-hidden="true">
            <svg viewBox="0 0 88 88" fill="none">
              <path d="M18 22h52M44 22v10" stroke="currentColor" strokeWidth="3" />
              <path d="M28 32c0 10-6 18-14 22M60 32c0 10 6 18 14 22" stroke="currentColor" strokeWidth="3" />
              <rect x="38" y="52" width="12" height="22" rx="2" stroke="currentColor" strokeWidth="3" />
              <path d="M28 74h32" stroke="currentColor" strokeWidth="3" />
            </svg>
          </div>
          <h1>
            Restoring Lives,
            <br />
            Divorce And Law
            <br />
            Professionals <Sparkle />
          </h1>
          <p className="hero__lede">
            We understand that divorce can be one of the most challenging and
            emotionally taxing experiences in life. Our dedicated team is here
            to help you move forward with clarity.
          </p>
          <div className="hero__actions">
            <Link href="/contact" className="button button--gold">
              Begin a transformation <span>→</span>
            </Link>
          </div>
          <div className="hero__experts">
            <div>
              <span className="hero__experts-script">Moreau lawyers</span>
              <small>Our expert attorneys</small>
            </div>
            <div className="avatar-stack">
              {attorneys.slice(0, 3).map((person) => (
                <span
                  key={person.name}
                  className="avatar-stack__item"
                  style={{ backgroundImage: `url(${person.image})` }}
                  title={person.name}
                />
              ))}
              <Link href="/attorneys" className="avatar-stack__more" aria-label="Meet the attorneys">
                +
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-collage">
          <div className="hero-collage__main">
            {/* <ImagePanel
              src="https://images.unsplash.com/photo-1609220136736-443140cff224?auto=format&fit=crop&w=1400&q=85"
              alt="Child holding a stuffed animal during a family conversation"
            /> */}
            <ImagePanel
              src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=85"
              alt="Person sitting with their head down"
            />
          </div>
          <div className="hero-collage__small hero-collage__small--one">
            <ImagePanel
              src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=85"
              alt="Person sitting with their head down"
            />
          </div>
          <div className="hero-collage__small hero-collage__small--two">
            <ImagePanel
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=700&q=85"
              alt="Professionals reviewing documents together"
            />
          </div>
          <div className="hero-stat">
            <div>
              <strong>546+</strong>
              <span>Successful cases</span>
            </div>
            <div>
              <strong>550+</strong>
              <span>Total divorce cases</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
