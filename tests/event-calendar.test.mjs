import assert from "node:assert/strict";
import test from "node:test";
import { formatEventDate, partitionEvents } from "../src/lib/event-calendar.ts";

const event = (overrides = {}) => ({
  id: "test-gathering", title: "Test gathering", draft: false,
  startDate: "2026-09-20", endDate: "2026-09-22",
  time: "7:00 pm", location: "Church", description: "Test description",
  recap: "Test recap", photos: [], ...overrides,
});

test("a multi-day event stays current until midnight after its final day in Erie", () => {
  const events = [event()];
  assert.equal(partitionEvents(events, new Date("2026-09-23T04:59:59Z")).upcoming.length, 1);
  assert.equal(partitionEvents(events, new Date("2026-09-23T05:00:00Z")).past.length, 1);
});

test("winter expiry follows Central Standard Time", () => {
  const events = [event({ startDate: "2026-12-01", endDate: "2026-12-01" })];
  assert.equal(partitionEvents(events, new Date("2026-12-02T05:59:59Z")).upcoming.length, 1);
  assert.equal(partitionEvents(events, new Date("2026-12-02T06:00:00Z")).past.length, 1);
});

test("events sort chronologically and past events show newest first, preserving albums", () => {
  const photo = { src: "/photos/church-family.jpg", alt: "Church family" };
  const list = [
    event({ id: "later", startDate: "2026-11-01", endDate: "2026-11-01" }),
    event({ id: "oldest", startDate: "2026-01-01", endDate: "2026-01-01" }),
    event({ id: "next", startDate: "2026-10-01", endDate: "2026-10-01" }),
    event({ id: "recent", photos: [photo] }),
  ];
  const result = partitionEvents(list, new Date("2026-09-23T12:00:00Z"));
  assert.deepEqual(result.upcoming.map((item) => item.id), ["next", "later"]);
  assert.deepEqual(result.past.map((item) => item.id), ["recent", "oldest"]);
  assert.deepEqual(result.past[0].photos, [photo]);
  assert.equal(result.past[0].recap, "Test recap");
  assert.equal(list[0].id, "later");
});

test("incomplete drafts stay off both lists", () => {
  assert.deepEqual(partitionEvents([event({ draft: true, startDate: null, endDate: null })]), { upcoming: [], past: [] });
});

test("invalid published dates, reversed ranges, duplicate IDs, and missing alt text fail clearly", () => {
  for (const overrides of [
    { startDate: null }, { endDate: "2026-02-30" }, { endDate: "2026-09-01" },
    { location: "" }, { photos: [{ src: "/photos/church-family.jpg", alt: "" }] },
    { poster: { src: "/photos/banner.jpg", alt: "" } },
    { sourceUrl: "javascript:alert(1)" },
  ]) assert.throws(() => partitionEvents([event(overrides)]));
  assert.throws(() => partitionEvents([event(), event()]), /unique/);
});

test("date labels retain the supplied calendar day", () => {
  assert.equal(formatEventDate("2026-09-22"), "September 22, 2026");
});
