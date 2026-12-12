import Sparkle from "./Sparkle";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lede?: string;
};

export default function PageHero({ eyebrow, title, lede }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="section-wrap page-hero__inner">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1>
          {title} <Sparkle />
        </h1>
        {lede ? <p>{lede}</p> : null}
      </div>
    </section>
  );
}
