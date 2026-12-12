import Icon, { type IconName } from "./Icon";
import Reveal from "@/components/Reveal";

const cards: { title: string; text: string; icon: IconName; dark?: boolean }[] = [
  {
    icon: "clock",
    title: "Réservation instantanée",
    text: "Choisissez votre lavage et validez votre créneau en quelques secondes, où que vous soyez.",
  },
  {
    icon: "sparkle",
    title: "Formules claires",
    text: "Extérieur, complet ou soin des finitions : comparez et choisissez sans surprise.",
    dark: true,
  },
  {
    icon: "car",
    title: "Lavage mobile",
    text: "Un professionnel vient à vous. Vous gardez votre journée, votre voiture reprend la route.",
  },
  {
    icon: "shield",
    title: "Suivi sécurisé",
    text: "Vos infos, votre rendez-vous et le statut du lavage restent au même endroit.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="gp-features gp-section" id="engagement">
      <div className="gp-wrap gp-split">
        <Reveal>
          <p className="gp-kicker gp-kicker--dark">Une app. Un lavage.</p>
          <h2 className="gp-heading">
            Une application.
            <br />
            <em>Tout votre entretien.</em>
          </h2>
          <p className="gp-lede">
            Notre application rassemble un parcours fluide et sûr pour payer,
            réserver et suivre vos lavages — la génération suivante du soin auto.
          </p>
          <a className="gp-btn gp-btn--dark" href="#services">
            Voir les formules <Icon name="arrow" />
          </a>
        </Reveal>
        <div className="gp-feature-grid">
          {cards.map((card, index) => (
            <Reveal delay={index * 80} key={card.title} as="article" className={`gp-card${card.dark ? " gp-card--dark" : ""}`}>
              <span className="gp-card__icon">
                <Icon name={card.icon} />
              </span>
              <h3 style={{ fontWeight: "bold" }}>{card.title}</h3>
              <p>{card.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
