import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { firm, practiceAreas } from "@/lib/firm";

export const metadata: Metadata = {
  title: "Practice Areas",
  description: `Business law, family law, criminal defense, and real estate at ${firm.name} in Paris.`,
};

export default function PracticeAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Practice"
        title="Where we advise and appear"
        lede="Four complementary practices, so a commercial problem, a family file, a criminal exposure, or a property dispute can be handled without sending you elsewhere."
      />
      <section className="section-wrap inner-page-section">
        <div className="grid gap-8">
          {practiceAreas.map((area) => (
            <article
              key={area.slug}
              className="practice-list-item"
            >
              <h2 className="font-serif text-3xl text-primary">{area.title}</h2>
              <div>
                <p className="leading-relaxed text-muted">{area.intro}</p>
                <Link
                  href={`/practice-areas/${area.slug}`}
                  className="mt-4 inline-block text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-8"
                >
                  Details and services
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
