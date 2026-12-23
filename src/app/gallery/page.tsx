import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, SubpageHero } from "@/components/ui";
import { gallery, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photos from the life of ${site.name} in ${site.city}, ${site.state} — fellowship meals, ladies' banquets, children's games and Sunday mornings.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main>
        <SubpageHero
          eyebrow="Gallery"
          title="Our church, lately"
          intro="Most of what makes a church a family does not happen in the pulpit. Here is some of the rest of it."
        />

        <section className="bg-paper py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6">
            {/* Masonry-ish columns keep every photo at its own aspect ratio,
                so nothing important gets cropped out of frame. */}
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {gallery.map((g) => (
                <figure
                  key={g.src}
                  className="mb-4 overflow-hidden rounded-sm border border-rule bg-cream"
                >
                  <div className={"displayAspect" in g ? `relative overflow-hidden ${g.displayAspect}` : ""}>
                    <Image
                      src={g.src}
                      alt={g.alt}
                      width={1200}
                      height={900}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={"displayAspect" in g ? "absolute inset-0 h-full w-full object-cover" : "h-auto w-full"}
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-[0.82rem] leading-snug text-muted">
                    {g.alt}
                  </figcaption>
                </figure>
              ))}
            </div>

            <p className="mt-12 text-center text-[1.02rem] leading-relaxed text-body">
              More photos and the most recent services are posted on our{" "}
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-navy hover:text-gold"
              >
                Facebook page
              </a>
              .
            </p>
            <div className="mt-8 text-center">
              <Button href="/visit" variant="outline">
                Come and be in the next one
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
