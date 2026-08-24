import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SubpageHero } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import MapCard from "@/components/MapCard";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Reach ${site.name} at ${site.street}, ${site.city}, ${site.state} ${site.zip} — call ${site.phone} or send us a message.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <SubpageHero
          eyebrow="Contact"
          title="Get in touch with us."
          intro="Call, message, or just come on Sunday. Whatever you need — a question, a prayer request, directions — we would be glad to hear from you."
        />

        <section className="bg-paper py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="display text-2xl">Our location</h2>
              <div className="rule-diamond mt-4 max-w-[6rem]">
                <span className="h-2 w-2 rotate-45 bg-gold" />
              </div>
              <address className="mt-6 space-y-1 text-[1.05rem] not-italic leading-relaxed text-ink">
                <p>{site.street}</p>
                <p>
                  {site.city}, {site.state} {site.zip}
                </p>
                <p className="text-[0.9rem] text-muted">{site.county}</p>
              </address>
              <p className="mt-5">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="display text-2xl text-navy hover:text-gold"
                >
                  {site.phone}
                </a>
              </p>
              <p className="mt-1 text-[0.88rem] text-muted">
                The church phone. Leave a message if we are in a service.
              </p>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-semibold text-navy hover:text-gold"
                >
                  Get directions →
                </a>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-semibold text-navy hover:text-gold"
                >
                  Find us on Facebook →
                </a>
              </div>

              <h2 className="display mt-12 text-2xl">Times of services</h2>
              <div className="rule-diamond mt-4 max-w-[6rem]">
                <span className="h-2 w-2 rotate-45 bg-gold" />
              </div>
              <dl className="mt-6 space-y-4">
                {services.map((block) => (
                  <div key={block.day}>
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-gold">
                      {block.day}
                    </dt>
                    {block.items.map((s) => (
                      <dd
                        key={s.name}
                        className="flex justify-between gap-4 border-b border-rule py-2 text-[0.98rem] text-body"
                      >
                        <span>{s.name}</span>
                        <span className="tabular-nums text-navy">{s.time}</span>
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="display text-2xl">Send us a message</h2>
              <div className="rule-diamond mt-4 max-w-[6rem]">
                <span className="h-2 w-2 rotate-45 bg-gold" />
              </div>
              <p className="mt-6 text-[1.02rem] leading-relaxed text-body">
                Fill this out and it comes straight to the church. We read every
                one.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-6xl px-6">
            <MapCard className="aspect-[16/9] sm:aspect-[2.6/1]" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
