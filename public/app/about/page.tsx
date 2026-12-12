import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { attorneys, firm } from "@/lib/firm";

export const metadata: Metadata = {
  title: "The Firm",
  description: `History, values, and approach of ${firm.name}, a Paris general-practice law firm.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A partnership for serious matters"
        lede={`${firm.name} advises from Paris on the legal questions that shape companies, families, liberty, and property.`}
      />
      <section className="section-wrap inner-page-section">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-primary">Our story</h2>
            <p className="mt-5 leading-relaxed text-muted">
              The firm was founded by Claire Moreau after years spent watching clients
              shuttle between specialists who never spoke to one another. Commercial
              disputes collided with family assets; property files sat next to
              criminal exposure. Moreau & Partners was built as a single cabinet
              that can hold those threads.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              We remain a partnership of working advocates. Files are not processed
              through a call centre. When you instruct us, a partner is responsible
              for the strategy, the correspondence, and—where needed—the hearing.
            </p>
            <h2 className="mt-12 text-3xl font-bold text-primary">How we approach a matter</h2>
            <p className="mt-5 leading-relaxed text-muted">
              First, we establish whether we can help. If the issue sits outside our
              four practices, we say so. If it sits inside them, we set out options
              in writing: procedure, timeline, and the work we would undertake.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              We appear before the courts of Paris and work daily with notaries,
              experts, and foreign counsel. English-speaking clients receive the
              same standard of advice as those who instruct us in French.
            </p>
          </div>
          <aside className="inner-page-aside">
            <h3 className="text-2xl font-bold text-primary">Chambers</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {firm.address}
              <br />
              {firm.city}
            </p>
            <p className="mt-4 text-sm text-muted">{firm.hours}</p>
            <Link
              href="/contact"
              className="mt-8 inline-block bg-primary px-5 py-3 text-sm font-semibold text-surface"
            >
              Request a consultation
            </Link>
          </aside>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { title: "Values", text: "Independence, discretion, and candour—before the file, during it, and after judgment." },
            { title: "Bar", text: "Members of the Paris Bar, bound by professional secrecy and the rules of the profession." },
            { title: "People", text: "Four partners, each owning a practice, available to clients without a layered account team." },
          ].map((item) => (
            <div key={item.title} className="inner-page-card">
              <h3 className="text-xl font-bold text-primary">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-primary">Partners</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {attorneys.map((person) => (
              <li key={person.name} className="inner-page-list-item">
                <span className="font-medium text-primary">{person.name}</span>
                <span className="text-sm text-muted">{person.focus}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/attorneys"
            className="mt-6 inline-block text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-8"
          >
            Meet the attorneys
          </Link>
        </div>
      </section>
    </>
  );
}
