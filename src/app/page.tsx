import Navbar from "@/components/Navbar";
import { connection } from "next/server";
import EventsPreview from "@/components/EventsPreview";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import ValuesBand from "@/components/ValuesBand";
import FirstVisit from "@/components/FirstVisit";
import MinistriesPreview from "@/components/MinistriesPreview";
import ScriptureBand from "@/components/ScriptureBand";
import MissionsPreview from "@/components/MissionsPreview";
import GalleryStrip from "@/components/GalleryStrip";
import FindUs from "@/components/FindUs";
import { services, site, siteUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: site.name,
  alternateName: "Erie Baptist",
  description: site.description,
  url: siteUrl,
  telephone: site.phone,
  slogan: site.tagline,
  sameAs: [site.facebook],
  image: `${siteUrl}/photos/church-exterior.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    addressLocality: site.city,
    addressRegion: site.stateCode,
    postalCode: site.zip,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.latitude,
    longitude: site.longitude,
  },
  event: services.flatMap((block) =>
    block.items.map((s) => ({
      "@type": "Event",
      name: `${s.name} — ${block.day}`,
      description: s.note,
      eventSchedule: {
        "@type": "Schedule",
        byDay: `https://schema.org/${block.day}`,
        startTime: s.time,
        repeatFrequency: "P1W",
      },
      location: {
        "@type": "Place",
        name: site.name,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.street,
          addressLocality: site.city,
          addressRegion: site.stateCode,
          postalCode: site.zip,
        },
      },
    })),
  ),
};

export default async function Home() {
  await connection();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <EventsPreview />
        <Welcome />
        <ValuesBand />
        <FirstVisit />
        <MinistriesPreview />
        <ScriptureBand />
        <MissionsPreview />
        <GalleryStrip />
        <FindUs />
      </main>
      <Footer />
    </>
  );
}
