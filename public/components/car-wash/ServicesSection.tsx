import Icon, { type IconName } from "./Icon";
import Reveal from "@/components/Reveal";

const services: { number: string; icon: IconName; title: string; description: string }[] = [
  {
    number: "01",
    icon: "sparkle",
    title: "Lavage extérieur",
    description: "Carrosserie, vitres, jantes : prenez soin de ce qui vous accompagne.",
  },
  {
    number: "02",
    icon: "car",
    title: "Lavage intérieur & extérieur",
    description: "Un soin complet pour repartir avec une voiture propre, dedans comme dehors.",
  },
  {
    number: "03",
    icon: "drop",
    title: "Soin des finitions",
    description: "Une attention particulière aux détails pour les voitures qui le méritent.",
  },
];

export default function ServicesSection() {
  return (
    <section className="gp-services gp-section" id="services">
      <div className="gp-wrap">
        <Reveal className="gp-split gp-split--end">
          <div>
            <p className="gp-kicker gp-kicker--dark">
              <span className="gp-kicker__dot" aria-hidden="true" />
              Une voiture, mille façons d’en prendre soin
            </p>
            <h2 className="gp-heading">
              Le bon lavage,
              <br />
              <em>au bon moment.</em>
            </h2>
          </div>
          <p className="gp-lede gp-services__lede">
            Besoin d’un lavage extérieur ou d’un soin complet ? Découvrez les
            prestations proposées et choisissez celle qui vous convient.
          </p>
        </Reveal>
        <div className="gp-service-grid">
          {services.map((service, index) => (
            <Reveal
              delay={index * 90}
              as="article"
              className="gp-service"
              key={service.number}
            >
              <div className="gp-service__top">
                <span className="gp-service__icon">
                  <Icon name={service.icon} />
                </span>
                <span className="gp-service__number">{service.number}</span>
              </div>
              <div className="gp-service__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="gp-service__link" href="#pricing">
                  <span>Voir les tarifs</span>
                  <Icon name="arrow" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
