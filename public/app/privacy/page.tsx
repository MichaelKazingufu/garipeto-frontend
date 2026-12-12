import type { Metadata } from "next";
import { getPrivacyPolicy } from "@/lib/api/server";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Consultez la politique de confidentialité et les informations relatives à la protection de vos données sur Garipeto.",
};

export default async function PrivacyPage() {
  const data = await getPrivacyPolicy();

  if (!data) {
    notFound();
  }

  return (
    <div className="privacy-page">
      <header className="privacy-hero">
        <div className="privacy-hero__inner">
          <p className="privacy-hero__eyebrow">
            <span aria-hidden="true" />
            Vie privée &amp; données personnelles
          </p>
          <h1>
            La confidentialité,
            <br />
            <span>en toute clarté.</span>
          </h1>
          <p className="privacy-hero__lede">
            Retrouvez les informations relatives à la politique de
            confidentialité de Garipeto.
          </p>
        </div>
      </header>

      <section className="privacy-document-wrap">
        <article
          className="privacy-document"
          aria-label="Politique de confidentialité"
        >
          <div className="privacy-document__bar">
            <span className="privacy-document__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3.5 19 6v5.3c0 4.4-2.9 7.6-7 9.2-4.1-1.6-7-4.8-7-9.2V6l7-2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="m9 12 2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="privacy-document__label">Document officiel</span>
            <span className="privacy-document__divider" aria-hidden="true" />
            <span className="privacy-document__note">Garipeto</span>
          </div>

          <div
            className="privacy-content"
            dangerouslySetInnerHTML={{ __html: data.content }}
          />
        </article>
      </section>
    </div>
  );
}
