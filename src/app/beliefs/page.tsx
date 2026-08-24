import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, SubpageHero } from "@/components/ui";
import { beliefs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "What We Believe",
  description: `The statement of faith of ${site.name} — the Scriptures, the Godhead, the person and work of Christ, salvation, the church, separation, and the return of Christ.`,
  alternates: { canonical: "/beliefs" },
};

export default function BeliefsPage() {
  return (
    <>
      <Navbar />
      <main>
        <SubpageHero
          eyebrow="Statement of faith"
          title="What we believe"
          intro="The Bible is our sole and final authority for faith and practice. This is what we hold, in full, without apology."
        />

        <section className="bg-paper py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="lg:grid lg:grid-cols-[16rem_1fr] lg:gap-14">
              {/* Contents — it is a long document; let people jump. */}
              <nav
                aria-label="Statement of faith contents"
                className="mb-12 lg:sticky lg:top-32 lg:mb-0 lg:self-start"
              >
                <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-muted">
                  Contents
                </h2>
                <ol className="mt-4 space-y-2 border-l border-rule">
                  {beliefs.map((b, i) => (
                    <li key={b.heading}>
                      <a
                        href={`#${slug(b.heading)}`}
                        className="-ml-px block border-l-2 border-transparent pl-4 text-[0.92rem] leading-snug text-body transition-colors hover:border-gold hover:text-navy"
                      >
                        <span className="mr-2 tabular-nums text-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {b.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="max-w-3xl">
                {beliefs.map((b, i) => (
                  <article
                    key={b.heading}
                    id={slug(b.heading)}
                    className="scroll-mt-32 border-t border-rule py-10 first:border-t-0 first:pt-0"
                  >
                    <p className="eyebrow">
                      Article {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="display mt-3 text-2xl sm:text-[1.9rem]">
                      {b.heading}
                    </h2>
                    <div className="prose-church mt-5 text-[1.03rem] text-body">
                      {b.paragraphs.map((p, j) => (
                        <p key={j}>{p}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <p className="script text-3xl text-gold sm:text-4xl">
              Not sure where you stand with God?
            </p>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-body">
              The most important thing on this whole website is not our
              statement of faith. It is the question of where you will spend
              eternity — and the Bible answers it plainly.
            </p>
            <div className="mt-9">
              <Button href="/salvation">The way to Heaven</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
