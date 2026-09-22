import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, SectionHeading, SubpageHero } from "@/components/ui";
import FindUs from "@/components/FindUs";
import PlanVisitForm from "@/components/PlanVisitForm";
import { services, site, siteUrl, visitFaq } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plan a Visit",
  description: `What to expect on your first visit to ${site.name} in ${site.city}, ${site.state} — service times, what to wear, the nursery, and the children's ministries.`,
  alternates: { canonical: "/visit" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: `${siteUrl}/visit`,
  mainEntity: visitFaq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function VisitPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main>
        <SubpageHero
          eyebrow="Plan a visit"
          title="Plan to be our guest."
          intro="We always consider it an honour for someone to choose to be in our services. We realise you have a choice — and our people will make you feel at home."
        />

        {/* Times first. It is the one thing a first-time visitor actually needs. */}
        <section className="bg-paper py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <SectionHeading
                  align="left"
                  eyebrow="Times of services"
                  title="When we meet"
                />
                <div className="mt-9 space-y-8">
                  {services.map((block) => (
                    <div key={block.day}>
                      <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-gold">
                        {block.day}
                      </h3>
                      <dl className="mt-4 divide-y divide-rule border-y border-rule">
                        {block.items.map((s) => (
                          <div
                            key={s.name}
                            className="flex items-baseline justify-between gap-6 py-4"
                          >
                            <div>
                              <dt className="display text-lg">{s.name}</dt>
                              <p className="mt-1 text-[0.9rem] text-muted">{s.note}</p>
                            </div>
                            <dd className="display shrink-0 text-2xl tabular-nums text-gold-bright">
                              {s.time}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button href={site.mapsUrl} external>
                    Get directions
                  </Button>
                  <Button href="#plan-a-visit" variant="outline">
                    Tell us you&rsquo;re coming
                  </Button>
                </div>
              </div>

              <div className="relative min-h-[22rem] overflow-hidden rounded-sm lg:min-h-full">
                <Image
                  src="/photos/church-front-door.jpg"
                  alt="The front steps and double doors of Erie Baptist Church at dusk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <SectionHeading
              eyebrow="First visit questions"
              title="The things guests actually ask"
              intro="When it comes to what we are and what we offer, it's simple. We offer preaching that is rooted in the Bible and relevant to your daily life. We make no apology for preaching the Word of God. We offer uplifting music, friendly child-care, and a loving church family."
            />
            <div className="mt-14 divide-y divide-rule border-y border-rule">
              {visitFaq.map((item) => (
                <div
                  key={item.q}
                  className="grid gap-4 py-8 md:grid-cols-[1fr_1.6fr] md:gap-10"
                >
                  <h3 className="display text-lg leading-snug md:text-xl">
                    {item.q}
                  </h3>
                  <p className="text-[1rem] leading-relaxed text-body">{item.a}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-[1.02rem] leading-relaxed text-body">
              Still wondering about something? Call the church at{" "}
              <a
                href={`tel:${site.phoneHref}`}
                className="font-semibold text-navy hover:text-gold"
              >
                {site.phone}
              </a>{" "}
              and let us help you.
            </p>
          </div>
        </section>

        {/* Let us know you're coming. Optional, and said so — a form that feels
            like a requirement keeps the shy visitor at home. */}
        <section id="plan-a-visit" className="scroll-mt-24 bg-paper py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-6">
            <SectionHeading
              eyebrow="Let us know"
              title="Tell us you&rsquo;re coming"
              intro="You are welcome to walk in on any Sunday with no warning at all. But if you would like someone watching for you at the door, tell us a little here and one of our people will look out for you."
            />
            <div className="mt-12">
              <PlanVisitForm />
            </div>
          </div>
        </section>

        <FindUs showTimes={false} />
      </main>
      <Footer />
    </>
  );
}
