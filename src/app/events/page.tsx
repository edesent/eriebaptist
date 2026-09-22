import type { Metadata } from "next";
import { connection } from "next/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import { Button, SubpageHero } from "@/components/ui";
import { getEvents } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming gatherings at Erie Baptist Church, plus photos and memories from past events.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  await connection();
  const { upcoming, past } = getEvents();

  return (
    <>
      <Navbar />
      <main>
        <SubpageHero eyebrow="Life at Erie Baptist" title="Together as a church family."
          intro="Make plans to join us, or look back at the moments we have shared." />
        <nav aria-label="Event sections" className="flex flex-wrap justify-center gap-6 border-b border-rule bg-paper px-6 py-5 text-sm font-semibold text-navy">
          <a href="#upcoming-events" className="hover:underline">Upcoming events</a>
          <a href="#past-events" className="hover:underline">Past events &amp; photos</a>
        </nav>
        <section id="upcoming-events" className="bg-paper py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="display text-3xl">Upcoming events</h2>
            <div className="mt-8 space-y-6">
              {upcoming.length ? upcoming.map((event) => <EventCard key={event.id} event={event} showPhotos />) : (
                <div className="rounded-sm border border-rule bg-cream p-8">
                  <p className="leading-relaxed">Check back for our next special gathering. You are welcome to join our regular services every Sunday and Wednesday.</p>
                  <div className="mt-6"><Button href="/visit">Service times &amp; visiting</Button></div>
                </div>
              )}
            </div>
          </div>
        </section>
        <section id="past-events" className="bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-6">
            <p className="eyebrow">Looking back</p>
            <h2 className="display mt-3 text-3xl">Past events &amp; photos</h2>
            <p className="mt-5 leading-relaxed">Remembering the meetings, meals, and moments we have shared.</p>
            <div className="mt-8 space-y-8">
              {past.length ? past.map((event) => <EventCard key={event.id} event={event} past showPhotos />) : (
                <div className="rounded-sm border border-rule bg-paper p-8">
                  <p className="leading-relaxed">Event stories and photo albums will appear here as they are shared. For now, enjoy a glimpse of our church family in the gallery.</p>
                  <div className="mt-6"><Button href="/gallery" variant="outline">Visit the gallery</Button></div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
