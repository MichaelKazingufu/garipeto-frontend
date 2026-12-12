import Icon, { type IconName } from "./Icon";
import Reveal from "@/components/Reveal";

const steps: { number: string; title: string; description: string; icon: IconName }[] = [
  {
    number: "01",
    title: "Choisissez votre lavage",
    description: "Sélectionnez la formule adaptée à votre véhicule et à vos envies.",
    icon: "car",
  },
  {
    number: "02",
    title: "Indiquez le lieu et l’heure",
    description: "Votre place de parking, votre adresse, le créneau qui vous arrange.",
    icon: "calendar",
  },
  {
    number: "03",
    title: "Profitez, c’est tout",
    description: "Un professionnel s’occupe de votre voiture pendant que vous vaquez à vos occupations.",
    icon: "sparkle",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="gp-how gp-section" id="how-it-works">
      <div className="gp-wrap">
        <Reveal>
          <p className="gp-kicker gp-kicker--dark">Le lavage auto, en toute simplicité</p>
          <h2 className="gp-heading">
            Trois étapes.
            <br />
            <em>Et c’est parti.</em>
          </h2>
          <p className="gp-lede">Trouvez votre service et préparez votre prochain lavage avec Garipeto.</p>
        </Reveal>
        <div className="gp-steps">
          {steps.map((step, index) => (
            <Reveal delay={index * 90} as="article" className="gp-step" key={step.number}>
              <span className="gp-step__num">{step.number}</span>
              <span className="gp-step__icon">
                <Icon name={step.icon} />
              </span>
              <h3 style={{ fontWeight: "bold" }}>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
