import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { attorneys, firm } from "@/lib/firm";

export const metadata: Metadata = {
  title: "Attorneys",
  description: `Partners of ${firm.name} in Paris.`,
};

export default function AttorneysPage() {
  return (
    <>
      <PageHero
        eyebrow="People"
        title="The partners"
        lede="Four advocates, each responsible for a practice. Files are not handed down a chain of unnamed associates."
      />
      <section className="section-wrap inner-page-section">
        <div className="grid gap-8 md:grid-cols-2">
          {attorneys.map((person) => (
            <article key={person.name} className="inner-page-card attorney-card">
              <div
                className="attorney-photo"
                style={{ backgroundImage: `url(${person.image})` }}
                role="img"
                aria-label={person.name}
              />
              <h2 className="mt-6 text-2xl font-bold text-primary">{person.name}</h2>
              <p className="mt-1 text-sm text-accent-dark">
                {person.role} · {person.focus}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{person.bio}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted">
                Languages · {person.languages}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-muted">
          To discuss a matter with a partner,{" "}
          <Link href="/contact" className="font-semibold text-primary underline decoration-accent underline-offset-4">
            request a consultation
          </Link>
          .
        </p>
      </section>
    </>
  );
}
