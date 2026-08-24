import Image from "next/image";
import { Button, SectionHeading } from "./ui";
import { gallery } from "@/lib/site";

export default function GalleryStrip() {
  const shots = gallery.slice(0, 6);
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our church, lately"
          title="Banquets, ball games and birthday cake for Jesus"
          intro="Most of what makes a church a family does not happen in the pulpit. Here is some of the rest of it."
        />
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {shots.map((g, i) => (
            <div
              key={g.src}
              className={`relative overflow-hidden rounded-sm ${
                i === 0 ? "col-span-2 row-span-2 aspect-square sm:aspect-[4/3]" : "aspect-square"
              }`}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/gallery" variant="outline">
            See the whole gallery
          </Button>
        </div>
      </div>
    </section>
  );
}
