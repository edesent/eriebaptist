export type ChurchEvent = {
  id: string;
  title: string;
  draft: boolean;
  startDate: string | null;
  endDate: string | null;
  time: string;
  location: string;
  description: string;
  recap: string;
  sourceUrl?: string;
  poster?: { src: string; alt: string };
  photos: { src: string; alt: string; caption?: string }[];
};

export type PublishedEvent = ChurchEvent & { startDate: string; endDate: string };

const churchTimeZone = "America/Chicago";

function validDate(value: string | null): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** Date-only events stay current through their final day in Erie, Kansas. */
export function partitionEvents(events: ChurchEvent[], now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: churchTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)!.value;
  const today = `${part("year")}-${part("month")}-${part("day")}`;
  const published: PublishedEvent[] = [];
  const ids = new Set<string>();

  for (const event of events) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(event.id) || ids.has(event.id)) {
      throw new Error(`Event IDs must be unique lowercase slugs: ${event.id}`);
    }
    ids.add(event.id);
    if (event.draft) continue;
    const { startDate, endDate } = event;
    if (!validDate(startDate) || !validDate(endDate) || endDate < startDate) {
      throw new Error(`Event "${event.id}" needs valid start/end dates in YYYY-MM-DD order.`);
    }
    if (!event.title.trim() || !event.description.trim() || !event.location.trim()) {
      throw new Error(`Event "${event.id}" needs a title, description, and location.`);
    }
    for (const photo of [...event.photos, ...(event.poster ? [event.poster] : [])]) {
      if (!photo.src.startsWith("/photos/") || !photo.alt.trim()) {
        throw new Error(`Event "${event.id}" photos need a /photos/ path and descriptive alt text.`);
      }
    }
    if (event.sourceUrl && !event.sourceUrl.startsWith("https://")) {
      throw new Error(`Event "${event.id}" needs an HTTPS source URL.`);
    }
    published.push({ ...event, startDate, endDate });
  }

  return {
    upcoming: published.filter((event) => event.endDate >= today)
      .sort((a, b) => a.startDate.localeCompare(b.startDate)),
    past: published.filter((event) => event.endDate < today)
      .sort((a, b) => b.endDate.localeCompare(a.endDate)),
  };
}

export function formatEventDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));
}
