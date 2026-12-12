import Icon from "./Icon";
import Reveal from "@/components/Reveal";

function StoreBadge({ store }: { store: "App Store" | "Google Play" }) {
  return (
    <div className="gp-store">
      <span aria-hidden="true">
        {store === "App Store" ? (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.9 12.8c0-2.2 1.8-3.3 1.9-3.4a4.2 4.2 0 0 0-3.3-1.8c-1.4-.2-2.7.8-3.4.8s-1.8-.8-3-.8a4.5 4.5 0 0 0-3.8 2.3c-1.6 2.8-.4 6.9 1.1 9.2.7 1.1 1.5 2.3 2.6 2.2 1-.1 1.4-.7 2.7-.7s1.7.7 2.8.7 1.9-1.1 2.5-2.2a9.5 9.5 0 0 0 1.1-2.4 3.8 3.8 0 0 1-2.2-3.9ZM14.7 6.2A4 4 0 0 0 15.6 3a4.1 4.1 0 0 0-2.8 1.4 3.8 3.8 0 0 0-.9 3.1 3.4 3.4 0 0 0 2.8-1.3Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M4.6 3.4c-.4.4-.6 1-.6 1.8v13.6c0 .8.2 1.4.6 1.8l8-8.6-8-8.6Z" />
            <path d="m13.7 13-7.5 8.1c.5.1 1 .1 1.6-.2l9.1-5.2-3.2-2.7Z" />
            <path d="m18.2 8.3-2.5-1.4-3.5 3.7 3.5 3.7 2.5-1.4c2.4-1.4 2.4-3.2 0-4.6Z" />
            <path d="M6.2 2.9 13.7 11l3.2-2.7-9.1-5.2c-.6-.3-1.1-.4-1.6-.2Z" />
          </svg>
        )}
      </span>
      <span>
        <small>Bientôt sur</small>
        <strong>{store}</strong>
      </span>
    </div>
  );
}

export default function DownloadSection() {
  return (
    <section className="gp-download gp-section" id="download">
      <div className="gp-wrap gp-download__inner">
        <Reveal>
          <p className="gp-kicker gp-kicker--dark">Le lavage auto dans votre poche</p>
          <h2 className="gp-heading">
            Votre prochain lavage
            <br />
            <em>commence ici.</em>
          </h2>
          <p className="gp-lede">
            Découvrez Garipeto, l’application qui rassemble les prestations de
            lavage auto pour vous aider à choisir simplement.
          </p>
          <div className="gp-stores">
            <StoreBadge store="App Store" />
            <StoreBadge store="Google Play" />
          </div>
          <small className="gp-fine">
            L’application Garipeto — votre prochain lavage en quelques gestes.
          </small>
        </Reveal>
        <Reveal delay={120} className="gp-hero__stage">
          <div className="gp-hero__glow" />
          <div className="gp-phone" aria-hidden="true">
            <div className="gp-phone__notch" />
            <div className="gp-phone__screen">
              <div className="gp-phone__hello">
                <span>BIENVENUE</span>
                <strong>
                  Prêt pour
                  <br />
                  la route.
                </strong>
              </div>
              <div className="gp-phone__grid">
                <div className="gp-tile gp-tile--cyan">
                  <small>App</small>
                  <b>Garipeto</b>
                </div>
                <div className="gp-tile gp-tile--lime">
                  <small>Status</small>
                  <b>Bientôt</b>
                </div>
              </div>
              <div className="gp-phone__nav">
                <span className="is-on">
                  <Icon name="car" />
                </span>
                <span>
                  <Icon name="sparkle" />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
