import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, SectionHeading, SubpageHero } from "@/components/ui";
import { ministries, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ministries",
  description: `Sunday School, discipleship, children's ministry, ladies' fellowship and more at ${site.name} in ${site.city}, ${site.state}.`,
  alternates: { canonical: "/ministries" },
};

export default function MinistriesPage() {
  return (
    <>
      <Navbar />
      <main>
        <SubpageHero
          eyebrow="Ministries"
          title="Grounded to grow. Equipped to serve. Sent to share."
          intro="A small church does not mean a thin week. Here is what goes on at Erie Baptist, and who it is for."
        />

        <section className="bg-paper py-20 sm:py-24">
          <div className="mx-auto max-w-6xl space-y-20 px-6 sm:space-y-24">
            {ministries.map((m, i) => (
              <article
                key={m.title}
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
                }`}
              >
                <figure
                  className={`relative m-0 overflow-hidden rounded-sm ${m.photo === "/photos/lighthouse-kids-logo.jpg" ? "aspect-square bg-[#fdfdfd]" : m.photo === "/photos/kids-kingdom-logo.png" ? "aspect-[3/2] bg-[#fefefe]" : m.photo === "/photos/discipleship-logo.jpg" ? "aspect-square" : "aspect-[4/3]"}`}
                >
                  <Image
                    src={m.photo}
                    alt={m.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                    style={m.photo === "/photos/lighthouse-kids-logo.jpg" ? {
                      clipPath: "polygon(0 1%, 100% 1%, 100% 84%, 84% 84%, 84% 99%, 0 99%)",
                    } : m.photo === "/photos/kids-kingdom-logo.png" ? {
                      clipPath: "inset(1% 0)",
                    } : undefined}
                  />
                </figure>
                <div>
                  <p className="eyebrow">
                    {String(i + 1).padStart(2, "0")} &nbsp;·&nbsp; Ministry
                  </p>
                  <h2 className="display mt-3 text-3xl sm:text-[2.35rem]">
                    {m.title}
                  </h2>
                  <div className="rule-diamond mt-5 max-w-[7rem]">
                    <span className="h-2 w-2 rotate-45 bg-gold" />
                  </div>
                  <p className="mt-6 text-[1.04rem] leading-relaxed text-body">
                    {m.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-navy py-20 text-cream sm:py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <SectionHeading
              tone="dark"
              eyebrow="Come and be part of it"
              title="There is a place in this for you."
              intro="Pick a service and come. If you would rather ask a question first, we are glad to answer it."
            />
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/visit" variant="gold">
                Plan your visit
              </Button>
              <Button href="/contact" variant="ghostLight">
                Ask us anything
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
