import type { ReactNode } from "react";


import { Chrome, Footer } from "../scenes/Coast";

type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type LegalDocumentProps = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
};

export function LegalDocument({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: LegalDocumentProps) {
  return (
    <div className="nx-doc">
      <Chrome locale="en" legal/>
      <main>
        <div className="nx-doc-hero">
          <div className="page-shell">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="mt-5 text-sm text-white/80">Last updated: {updated}</p>
          </div>
        </div>
      <div className="page-shell py-16 sm:py-20 lg:grid lg:grid-cols-[240px_minmax(0,760px)] lg:gap-20 lg:py-28">
        <aside className="hidden lg:block">
          <nav className="sticky top-28 border-l border-white/10 pl-5" aria-label={`${title} sections`}>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e32c49]">
              On this page
            </p>
            <div className="space-y-3">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-sm leading-5 text-white/70 transition-colors hover:text-white"
                >
                  {section.title}
                </a>
              ))}
            </div>
          </nav>
        </aside>

        <article>
          <div className="max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
            {intro}
          </div>

          <div className="mt-16 space-y-14 sm:mt-20 sm:space-y-16">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-t border-white/[0.08] pt-8"
              >
                <h2 className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
                  {section.title}
                </h2>
                <div className="legal-copy mt-5 space-y-5 text-[0.98rem] leading-7 text-white/75 sm:text-base sm:leading-8">
                  {section.content}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>

      </main>
      <Footer locale="en"/>
    </div>
  );
}
