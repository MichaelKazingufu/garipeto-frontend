import Icon from "./Icon";
import Reveal from "@/components/Reveal";

export default function PromiseSection() {
  return (
    <section className="gp-promise gp-section" id="promesse">
      <div className="gp-wrap gp-promise__inner">
        <Reveal>
          <span className="gp-promise__icon">
            <Icon name="car" />
          </span>
          <strong className="gp-heading">Votre voiture</strong>
          <p className="gp-lede">Votre prochain lavage, simplifié.</p>
        </Reveal>
        <Reveal delay={100}>
          <span className="gp-promise__mark" aria-hidden="true">✦</span>
          <p className="gp-kicker">Notre promesse</p>
          <blockquote>
            « Prendre soin de sa voiture devrait être aussi simple que de prendre la route. »
          </blockquote>
          <div className="gp-rating">
            <div className="gp-rating__faces" aria-hidden="true">
              <i>G</i>
            </div>
            <small>Le lavage auto, version Garipeto</small>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
