import { Button, SectionHeading } from "./ui";
import { visitFaq } from "@/lib/site";

export default function FirstVisit() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Never been to a church like this?"
          title="Here is exactly what will happen"
          intro="When it comes to what we are and what we offer, it's simple. We offer preaching rooted in the Bible, uplifting music, friendly child-care, and a loving church family."
        />

        <div className="mt-14 divide-y divide-rule border-y border-rule">
          {visitFaq.slice(0, 3).map((item) => (
            <div key={item.q} className="grid gap-4 py-8 md:grid-cols-[1fr_1.6fr] md:gap-10">
              <h3 className="display text-lg leading-snug md:text-xl">{item.q}</h3>
              <p className="text-[1rem] leading-relaxed text-body">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/visit">Read all the questions</Button>
        </div>
      </div>
    </section>
  );
}
