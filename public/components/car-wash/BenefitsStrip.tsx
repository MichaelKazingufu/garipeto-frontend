const marks = [
  "Garipeto",
  "Lavage mobile",
  "Sans détour",
  "Chez vous",
  "En quelques gestes",
  "Votre créneau",
];

export default function BenefitsStrip() {
  const loop = [...marks, ...marks];

  return (
    <section className="gp-marquee" aria-label="Les piliers de Garipeto">
      <p>Des conducteurs qui veulent aller droit au but choisissent Garipeto.</p>
      <div className="gp-marquee__track">
        {loop.map((mark, index) => (
          <span key={`${mark}-${index}`}>{mark}</span>
        ))}
      </div>
    </section>
  );
}
