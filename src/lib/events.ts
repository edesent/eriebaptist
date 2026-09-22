import data from "@/data/events.json";
import { partitionEvents, type ChurchEvent } from "./event-calendar";

export const events: ChurchEvent[] = data;

// Validate published content during builds as well as at request time.
partitionEvents(events);

export function getEvents() {
  return partitionEvents(events);
}
