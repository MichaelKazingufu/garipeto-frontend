import Icon from "./Icon";

export default function HeroSection() {
  return (
    <section className="gp-hero" id="home">
      <div className="gp-wrap gp-hero__inner">
        <div className="gp-hero__copy">
          <p className="gp-kicker">
            <span className="gp-kicker__dot" />
            Le lavage auto nouvelle génération
          </p>
          <h1>
            Le lavage auto
            <br />
            <em>nouvelle génération.</em>
          </h1>
          <p className="gp-hero__lede">
            Garipeto rassemble vos lavages, votre lieu et votre créneau dans
            une application fluide, sûre, pensée pour reprendre la route.
          </p>
          <div className="gp-hero__actions">
            <a className="gp-btn" href="#download">
              Commencer <Icon name="arrow" />
            </a>
            <a className="gp-text-link" href="#how-it-works">
              Voir comment ça marche <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>

        <div className="gp-hero__stage" aria-hidden="true">
          <div className="gp-hero__glow" />
          <div className="gp-phone">
            <div className="gp-phone__notch" />
            <div className="gp-phone__screen">
              <div className="gp-phone__hello">
                <span>PROCHAIN LAVAGE</span>
                <strong>Aujourd’hui</strong>
              </div>
              <div className="gp-phone__grid">
                <div className="gp-tile gp-tile--cream">
                  <small>Extérieur</small>
                  <b>Carrosserie</b>
                </div>
                <div className="gp-tile gp-tile--mint">
                  <small>Complet</small>
                  <b>Intérieur</b>
                </div>
                <div className="gp-tile gp-tile--lime">
                  <small>Créneau</small>
                  <b>Aujourd’hui</b>
                </div>
                <div className="gp-tile gp-tile--dark">
                  <small>Activité</small>
                  <div className="gp-phone__bars">
                    <i /><i /><i /><i /><i />
                  </div>
                </div>
              </div>
              <div className="gp-phone__nav">
                <span className="is-on"><Icon name="car" /></span>
                <span><Icon name="calendar" /></span>
                <span><Icon name="location" /></span>
                <span><Icon name="shield" /></span>
              </div>
            </div>
          </div>
        </div>

        <div className="gp-hero__stats">
          <p className="gp-hero__lede" style={{ margin: 0, maxWidth: 220 }}>
            Il est temps de soigner votre voiture. Rejoignez les conducteurs déjà lancés.
          </p>
          <div className="gp-rating">
            <div className="gp-rating__faces" aria-hidden="true">
              <i>A</i><i>M</i><i>L</i>
            </div>
            <small>★ 4.9 — Avis testeurs</small>
          </div>
          <div className="gp-stat">
            <strong>1 app</strong>
            <span>Tout au même endroit</span>
          </div>
          <div className="gp-stat">
            <strong>3+</strong>
            <span>Formules de lavage</span>
          </div>
        </div>
      </div>
    </section>
  );
}
