import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, SubpageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Way to Heaven",
  description:
    "The Bible answers plainly how a person can know they are going to Heaven. Five things it says about you, about God, and about what the Lord Jesus Christ has already done.",
  alternates: { canonical: "/salvation" },
};

const steps = [
  {
    n: "One",
    heading: "God loves you.",
    verse:
      "“For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.”",
    ref: "John 3:16",
    body: "Whatever you have done and wherever you have been, this is where the Bible starts. Not with your record — with His love.",
  },
  {
    n: "Two",
    heading: "But every one of us has sinned.",
    verse: "“For all have sinned, and come short of the glory of God.”",
    ref: "Romans 3:23",
    body: "Not just the obvious offenders. All. Good people, church people, kind people. Sin is not a matter of degree; it is a matter of nature, and we inherited it.",
  },
  {
    n: "Three",
    heading: "Sin has a price, and it is death.",
    verse:
      "“For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.”",
    ref: "Romans 6:23",
    body: "Wages are earned. A gift is not. That single verse holds both halves of the whole matter — what we have coming, and what God offers instead.",
  },
  {
    n: "Four",
    heading: "Christ paid it in your place.",
    verse:
      "“But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.”",
    ref: "Romans 5:8",
    body: "He did not wait for us to clean ourselves up first. He died for us as we were, was buried, and rose again the third day — and He is alive today.",
  },
  {
    n: "Five",
    heading: "You must receive Him yourself.",
    verse:
      "“That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.”",
    ref: "Romans 10:9",
    body: "Nobody is saved by being born into a Christian family, by being baptised, or by joining a church. It is a personal matter between you and the Lord — repentance toward God and faith toward our Lord Jesus Christ.",
  },
];

export default function SalvationPage() {
  return (
    <>
      <Navbar />
      <main>
        <SubpageHero
          eyebrow="The most important page here"
          title="The way to Heaven"
          intro="This is not complicated, and it is not ours to change. Here is what the Bible says, in five steps, in the words of the King James Bible."
        />

        <section className="bg-paper py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-6">
            <ol className="space-y-12">
              {steps.map((s) => (
                <li key={s.n} className="border-t border-rule pt-10 first:border-t-0 first:pt-0">
                  <p className="eyebrow">Step {s.n}</p>
                  <h2 className="display mt-3 text-2xl sm:text-[2rem]">
                    {s.heading}
                  </h2>
                  <blockquote className="mt-6 border-l-2 border-gold bg-cream px-6 py-5">
                    <p className="display text-[1.1rem] font-normal leading-relaxed sm:text-[1.2rem]">
                      {s.verse}
                    </p>
                    <cite className="mt-3 block text-[0.72rem] font-bold uppercase not-italic tracking-[0.2em] text-muted">
                      {s.ref}
                    </cite>
                  </blockquote>
                  <p className="mt-5 text-[1.03rem] leading-relaxed text-body">
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-navy py-20 text-cream sm:py-24">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <p className="script text-3xl text-gold-soft sm:text-4xl">
              Would you like to settle it today?
            </p>
            <p className="mt-7 text-[1.05rem] leading-relaxed text-cream/85">
              You can call on the Lord right where you are. Tell Him you know you
              are a sinner, that you believe He died and rose again for you, and
              ask Him to save you. He has never turned away one person who came
              to Him in earnest.
            </p>
            <blockquote className="display mt-9 text-[1.35rem] leading-snug text-cream sm:text-[1.6rem]">
              “For whosoever shall call upon the name of the Lord shall be
              saved.”
            </blockquote>
            <cite className="mt-4 block text-[0.72rem] font-bold uppercase not-italic tracking-[0.2em] text-gold-soft">
              Romans 10:13
            </cite>

            <p className="mt-10 text-[1.02rem] leading-relaxed text-cream/85">
              If you did, or if you want someone to sit down and go through it
              with you, we would count it a privilege. Call the church at{" "}
              <a
                href={`tel:${site.phoneHref}`}
                className="font-semibold text-gold-soft hover:underline"
              >
                {site.phone}
              </a>
              , or let us know.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/contact" variant="gold">
                Tell us about it
              </Button>
              <Button href="/visit" variant="ghostLight">
                Come this Sunday
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
