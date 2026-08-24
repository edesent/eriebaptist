import Image from "next/image";
import Link from "next/link";
import { Button, SectionHeading } from "./ui";
import { ministries } from "@/lib/site";

export default function MinistriesPreview() {
  const featured = ministries.slice(0, 3);
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Life at Erie Baptist"
          title="Something for every age in the house"
          intro="A small church does not mean a thin week. Classes for every age, a children's service, ladies' fellowships, and a table that always seems to have room at it."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((m) => (
            <Link
              key={m.title}
              href="/ministries"
              className="group flex flex-col overflow-hidden rounded-sm border border-rule bg-cream transition-shadow hover:shadow-[0_24px_50px_-34px_rgba(13,56,102,0.55)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={m.photo}
                  alt={m.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="display text-xl">{m.title}</h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-body">
                  {m.body}
                </p>
                <span className="mt-5 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-gold group-hover:text-navy">
                  All ministries →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/ministries" variant="outline">
            See everything going on
          </Button>
        </div>
      </div>
    </section>
  );
}
