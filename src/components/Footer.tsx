import Link from "next/link";
import { Logo } from "./Logo";
import { nav, services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <Logo markClass="h-16 w-16" tone="dark" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/75">
            {site.descriptor}
          </p>
          <p className="script mt-4 text-2xl text-gold-soft">{site.tagline}</p>
        </div>

        <div>
          <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-gold-soft">
            Where to find us
          </h2>
          <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-cream/85">
            <p>{site.street}</p>
            <p>
              {site.city}, {site.state} {site.zip}
            </p>
            <p className="pt-2">
              <a href={`tel:${site.phoneHref}`} className="hover:text-gold-soft">
                {site.phone}
              </a>
            </p>
          </address>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a href={site.mapsUrl} target="_blank" rel="noreferrer noopener" className="text-gold-soft hover:underline">
              Get directions
            </a>
            <a href={site.facebook} target="_blank" rel="noreferrer noopener" className="text-gold-soft hover:underline">
              Facebook
            </a>
            <Link href="/contact" className="text-gold-soft hover:underline">
              Send a message
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-gold-soft">
            Times of services
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            {services.map((block) => (
              <div key={block.day}>
                <dt className="font-semibold text-cream">{block.day}</dt>
                {block.items.map((s) => (
                  <dd key={s.name} className="flex justify-between gap-4 text-cream/80">
                    <span>{s.name}</span>
                    <span className="tabular-nums text-gold-soft">{s.time}</span>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p>
              <a
                href="https://dfd.llc"
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-cream hover:underline"
              >
                Church website development
              </a>{" "}
              by dfd.llc
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/events" className="hover:text-cream">Events</Link>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-cream">
                {n.label}
              </Link>
            ))}
            <Link href="/salvation" className="hover:text-cream">
              The Way to Heaven
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
