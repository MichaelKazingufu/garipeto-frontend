import Icon from "./Icon";
import Reveal from "@/components/Reveal";

export default function DashboardSection() {
  return (
    <>
      <section className="gp-dash gp-section">
        <div className="gp-wrap gp-split">
          <Reveal className="gp-visual">
            <div className="gp-blob gp-blob--one" />
            <div className="gp-blob gp-blob--two" />
            <div className="gp-chart">
              <header>
                <b>Mes lavages</b>
                <span>Semaine ▾</span>
              </header>
              <div className="gp-chart__bars">
                <i /><i /><i /><i /><i /><i />
              </div>
            </div>
            <div className="gp-pass">
              <small>GARIPETO</small>
              <strong>4182  ····  0016</strong>
              <b>Carte fidélité</b>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="gp-kicker gp-kicker--dark">Simple, sûr, sans détour</p>
            <h2 className="gp-heading">
              Envoyez et suivez
              <br />
              <em>votre lavage en un instant.</em>
            </h2>
            <p className="gp-lede">
              Fini d’attendre le bon créneau. Avec Garipeto, vous déclenchez
              le soin depuis votre téléphone — et votre voiture reprend la route.
            </p>
            <a className="gp-btn" href="#download">
              Commencer <Icon name="arrow" />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="gp-control gp-section">
        <div className="gp-wrap gp-split">
          <Reveal>
            <p className="gp-kicker gp-kicker--dark">Simple, sécurisé, pratique</p>
            <h2 className="gp-heading">
              Prenez le contrôle
              <br />
              <em>de votre entretien.</em>
            </h2>
            <p className="gp-lede">
              L’application rassemble vos formules, vos adresses et vos
              rendez-vous. Vous voyez ce qui compte, sans détour.
            </p>
          </Reveal>
          <Reveal delay={80} className="gp-visual gp-visual--end">
            <div className="gp-blob gp-blob--two gp-blob--alt" />
            <div className="gp-chart gp-chart--end">
              <header>
                <b>Mes coûts</b>
                <span>Mois ▾</span>
              </header>
              <div className="gp-chart__bars">
                <i /><i /><i /><i /><i /><i />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
