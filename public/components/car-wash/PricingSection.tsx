import Icon from "./Icon";
import Reveal from "@/components/Reveal";

const packages = [
  {
    title: "Lavage complet",
    description: "Disponible pour toutes les marques, hors poids lourds.",
    price: "15 $",
    features: [
      "Tout inclus +",
      "Lavage extérieur",
      "Lavage intérieur",
      "Lavage moteur",
    ],
  },
  {
    title: "Lavage moteur",
    description: "Disponible pour toutes les marques, hors poids lourds.",
    price: "7 $",
    features: [
      "Nettoyage des compartiments moteur",
      "Nettoyage des poussières et saletés accumulées",
      "Respect des composants sensibles",
      "Rinçage contrôlé et finition",
      "Élimination de la boue et des résidus d’huile",
    ],
  },
  {
    title: "Lavage extérieur",
    description: "Disponible pour toutes les marques, hors poids lourds.",
    price: "8 $",
    features: [
      "Lavage de la carrosserie",
      "Cire lustrante",
      "Nettoyage des jantes",
      "Brillance des pneus",
      "Nettoyage des vitres intérieures et extérieures",
      "Séchage et cirage",
    ],
  },
  {
    title: "Lavage intérieur",
    description: "Disponible pour toutes les marques, hors poids lourds.",
    price: "7 $",
    features: [
      "Soufflette",
      "Aspiration des tapis en profondeur",
      "Frottage des sièges",
      "Aspiration du coffre",
      "Nettoyage des vitres intérieures",
      "Nettoyage du plafond et dépoussiérage",
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="gp-pricing gp-section" id="pricing">
      <div className="gp-wrap">
        <Reveal>
          <p className="gp-kicker gp-kicker--dark">Des options selon vos besoins</p>
          <h2 className="gp-heading">
            Choisissez votre soin.
            <br />
            <em>En toute clarté.</em>
          </h2>
          <p className="gp-lede">
            Découvrez nos formules, leurs tarifs et les prestations incluses.
          </p>
        </Reveal>

        <div className="gp-price-grid">
          {packages.map((item, index) => (
            <Reveal
              delay={index * 90}
              as="article"
              className="gp-price"
              key={item.title}
            >
              <h3>{item.title}</h3>
              <p className="gp-price__description">{item.description}</p>
              <div className="gp-price__amount">
                <strong>{item.price}</strong>
              </div>
              <ul className="gp-price__features">
                {item.features.map((feature) => (
                  <li key={feature}>
                    <span className="gp-price__check">
                      <Icon name="check" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a className="gp-price__action" href="#download">
                <Icon name="arrow" />
                <span>Découvrir Garipeto</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
