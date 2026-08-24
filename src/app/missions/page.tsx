import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, SectionHeading, SubpageHero } from "@/components/ui";
import { missions, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Missions",
  description: `${site.name} supports missionaries in North and Central and South America, Europe, Africa, Asia and the Pacific. Meet the missionaries we pray for by name.`,
  alternates: { canonical: "/missions" },
};

const total = missions.reduce((n, r) => n + r.people.length, 0);

export default function MissionsPage() {
  return (
    <>
      <Navbar />
      <main>
        <SubpageHero
          eyebrow="Missions"
          title={`${total} missionaries. Six continents.`}
          intro="Erie Baptist Church supports missionaries from Ontario to Uruguay, from Spain to Zambia, from Guam to the Philippines. Their letters get read out loud here, and we pray for them by name."
        />

        <section className="bg-paper py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="space-y-14">
              {missions.map((region) => {
                const count: number = region.people.length;
                return (
                <div key={region.region}>
                  <div className="flex items-baseline gap-4">
                    <h2 className="display text-2xl sm:text-3xl">{region.region}</h2>
                    <span className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-muted">
                      {count} {count === 1 ? "missionary" : "missionaries"}
                    </span>
                  </div>
                  <div className="mt-5 h-[2px] w-full bg-gradient-to-r from-gold-soft via-rule to-transparent" />
                  <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                    {region.people.map((p) => (
                      <li
                        key={p.names}
                        className="border-l-2 border-gold-soft pl-4"
                      >
                        <p className="display text-[1.05rem] leading-snug">
                          {p.names}
                        </p>
                        <p className="mt-1 text-[0.9rem] text-muted">{p.field}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                );
              })}
            </div>

            <p className="mt-16 rounded-sm border border-rule bg-cream p-6 text-[0.98rem] leading-relaxed text-body">
              If you would like to write to one of our missionaries or send
              support through the church, call the office at{" "}
              <a
                href={`tel:${site.phoneHref}`}
                className="font-semibold text-navy hover:text-gold"
              >
                {site.phone}
              </a>{" "}
              or{" "}
              <a href="/contact" className="font-semibold text-navy hover:text-gold">
                send us a message
              </a>{" "}
              and we will pass their address along.
            </p>
          </div>
        </section>

        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="On the field"
              title="Bible clubs in the Philippines"
              intro="Fran and Marvel Aquilinos take the Word to the neighbourhoods of the Philippines — down the alleys, on the kerb, wherever the children will sit and listen."
            />
            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image
                  src="/photos/missions-philippines-bible-club.jpg"
                  alt="A missionary reading to children seated along a narrow street during a neighbourhood Bible club in the Philippines"
                  fill
                  sizes="(max-width: 640px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image
                  src="/photos/missions-philippines-children.jpg"
                  alt="Children posing together after a neighbourhood Bible club in the Philippines"
                  fill
                  sizes="(max-width: 640px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="mt-12 text-center">
              <Button href="/contact" variant="outline">
                Ask about supporting a missionary
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
