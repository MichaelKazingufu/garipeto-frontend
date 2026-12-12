import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { getPracticeArea, practiceAreas } from "@/lib/firm";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) return { title: "Practice area" };
  return {
    title: area.title,
    description: area.summary,
  };
}

export default async function PracticeAreaPage({ params }: PageProps) {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) notFound();

  return (
    <>
      <PageHero eyebrow="Practice" title={area.title} lede={area.intro} />
      <section className="section-wrap inner-page-section">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl text-primary">How we can help</h2>
            <ul className="mt-6 space-y-3">
              {area.services.map((service) => (
                <li key={service} className="border-l-2 border-accent pl-4 text-muted">
                  {service}
                </li>
              ))}
            </ul>
            <p className="mt-8 leading-relaxed text-muted">{area.summary}</p>
          </div>
          <aside className="inner-page-aside">
            <h3 className="font-serif text-2xl text-primary">Instruct us</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Describe the situation in a few lines. We will confirm whether this
              practice is the right fit and propose a consultation.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block bg-primary px-5 py-3 text-sm font-semibold text-surface"
            >
              Request a consultation
            </Link>
            <p className="mt-8 text-xs uppercase tracking-[0.2em] text-accent-dark">
              Other practices
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {practiceAreas
                .filter((item) => item.slug !== area.slug)
                .map((item) => (
                  <li key={item.slug}>
                    <Link className="text-primary hover:underline" href={`/practice-areas/${item.slug}`}>
                      {item.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
