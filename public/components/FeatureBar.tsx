const features = [
  {
    title: "Professional secrecy",
    text: "Every engagement is covered by the ethical rules of the Paris Bar.",
  },
  {
    title: "Paris-based, internationally minded",
    text: "Local procedure with counsel that can work in English from the first call.",
  },
  {
    title: "Direct partner access",
    text: "Your matter is led by a named partner, not a rotating junior desk.",
  },
  {
    title: "Clear next steps",
    text: "We explain options, risks, and costs before you instruct us.",
  },
];

export default function FeatureBar() {
  return (
    <section className="feature-bar">
      <div className="feature-bar__inner">
        {features.map((feature) => (
          <div key={feature.title} className="feature-item">
            <span className="feature-item__number">0{features.indexOf(feature) + 1}</span>
            <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
