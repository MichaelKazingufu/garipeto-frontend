import Sparkle from "./Sparkle";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${align === "center" ? "section-heading--center" : ""}`}>
      {eyebrow ? (
        <span className={`eyebrow ${light ? "eyebrow--light" : ""}`}>{eyebrow}</span>
      ) : null}
      <h2 className={light ? "heading heading--light" : "heading"}>
        {title} <Sparkle />
      </h2>
      {description ? (
        <p className={light ? "lede lede--light" : "lede"}>{description}</p>
      ) : null}
    </div>
  );
}
