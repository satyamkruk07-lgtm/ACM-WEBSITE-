import { EVENTS } from './events.js';

/**
 * Gallery collections organized strictly by official ACM Shivalik events.
 * Uses only authentic verified project photography and assets; events awaiting photos
 * gracefully render an editorial archive card without stock photos.
 */
export const GALLERY_EVENTS = EVENTS.map((event) => ({
  eventId: event.id,
  label: `${event.title} – ${event.periodLabel}`,
  shortTitle: event.title,
  periodLabel: event.periodLabel,
  category: event.category,
  photos: event.images.map((img, idx) => ({
    ...img,
    eventId: event.id,
    eventTitle: event.title,
    periodLabel: event.periodLabel,
    category: event.category,
    indexInEvent: idx,
  })),
}));

export const ALL_GALLERY_PHOTOS = GALLERY_EVENTS.flatMap((group) => group.photos);
