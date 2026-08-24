import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, SectionHeading, SubpageHero } from "@/components/ui";
import ScriptureBand from "@/components/ScriptureBand";
import { leaders, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Our Church",
  description: `${site.descriptor} Meet the church family and leadership of ${site.name} in ${site.city}, ${site.state}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <SubpageHero
          eyebrow="About us"
          title="An old-fashioned church, still at it."
          intro={site.descriptor}
        />

        <section className="bg-paper py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Who we are"
                title="Plain preaching, real people"
              />
              <div className="prose-church mt-7 text-[1.04rem] text-body">
                <p>
                  Erie Baptist Church is an independent, fundamental,
                  soul-winning, King James Bible-believing church in Erie,
                  Kansas. We are not part of a denomination and we answer to no
                  board or conference — Christ is the head of this church, and
                  the Bible is our sole and final authority for faith and
                  practice.
                </p>
                <p>
                  In practice that means something simple. Every service, the
                  Book gets opened and preached. We sing hymns and choruses that
                  honour the Lord. We look after each other&rsquo;s children, we
                  eat together often, and we pray by name for missionaries on six
                  continents.
                </p>
                <p>
                  We are a small congregation in a small town, which is exactly
                  why there is room for you here. Whether you grew up in a pew or
                  have never been inside a church in your life, you can come and
                  sit and listen, and nobody will make a fuss over you.
                </p>
              </div>
              <p className="script mt-8 text-4xl text-gold">{site.tagline}</p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/beliefs">Read what we believe</Button>
                <Button href="/visit" variant="outline">
                  Plan your first visit
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image
                  src="/photos/church-exterior.jpg"
                  alt={`The white clapboard building of ${site.name} on a clear summer day`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image
                  src="/photos/church-front-door.jpg"
                  alt="The front steps and double doors of the church at dusk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Our staff"
              title="The men who serve this church"
              intro="A pastor and two deacons — and their families, who serve right alongside them."
            />
            <div className="mt-14 grid gap-8 sm:grid-cols-3">
              {leaders.map((l) => (
                <article
                  key={l.name}
                  className="overflow-hidden rounded-sm border border-rule bg-paper"
                >
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={l.photo}
                      alt={l.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <p className="eyebrow">{l.role}</p>
                    <h3 className="display mt-2 text-xl">{l.name}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-body">
                      {l.blurb}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ScriptureBand />
      </main>
      <Footer />
    </>
  );
}
