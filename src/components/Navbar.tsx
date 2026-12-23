"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Thin brand bar — carries the service times so a first-time visitor
          never has to hunt for them. */}
      <div className="hidden bg-navy text-cream md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-[0.78rem]">
          <p className="tracking-wide">
            <span className="text-gold-soft">Sundays</span> 9:30 Sunday School
            <span className="mx-2 text-navy-mid">•</span>10:30 Worship
            <span className="mx-2 text-navy-mid">•</span>6:00 Evening
            <span className="mx-2 text-navy-mid">•</span>
            <span className="text-gold-soft">Wednesdays</span> 7:00 Bible Study
          </p>
          <p className="flex items-center gap-4">
            <a href={`tel:${site.phoneHref}`} className="hover:text-gold-soft">
              {site.phone}
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-gold-soft"
            >
              Facebook
            </a>
          </p>
        </div>
      </div>

      <div
        className={`border-b border-rule bg-paper/95 backdrop-blur transition-shadow ${
          lifted ? "shadow-[0_6px_24px_-16px_rgba(13,56,102,0.5)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <Link href="/" aria-label={`${site.name} home`}>
            <Logo markClass="h-12 w-[60px] sm:h-14 sm:w-[70px]" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded px-3 py-2 text-[0.83rem] font-semibold uppercase tracking-[0.1em] text-body transition-colors hover:bg-cream hover:text-navy"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/visit"
              className="ml-2 rounded-full bg-navy px-5 py-2.5 text-[0.8rem] font-bold uppercase tracking-[0.1em] text-cream transition-colors hover:bg-navy-deep"
            >
              Visit Sunday
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded border border-rule lg:hidden"
          >
            <span
              className={`block h-[2px] w-5 bg-navy transition-transform ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span className={`block h-[2px] w-5 bg-navy transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`block h-[2px] w-5 bg-navy transition-transform ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 top-0 z-40 overflow-y-auto bg-paper px-6 pb-16 pt-24 lg:hidden">
          <nav className="flex flex-col divide-y divide-rule">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="display py-4 text-2xl"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/visit"
            onClick={() => setOpen(false)}
            className="mt-8 block rounded-full bg-navy px-6 py-4 text-center font-bold uppercase tracking-[0.1em] text-cream"
          >
            Plan your visit
          </Link>
          <div className="mt-8 space-y-1 text-sm text-muted">
            <p>{site.street}</p>
            <p>
              {site.city}, {site.state} {site.zip}
            </p>
            <p>
              <a href={`tel:${site.phoneHref}`} className="text-navy">
                {site.phone}
              </a>
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
