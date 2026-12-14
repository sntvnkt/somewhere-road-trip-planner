import { places } from './data';
import type { Trip } from './planner';

export function isValidTrip(value: unknown): value is Trip {
 if (!value || typeof value !== 'object') return false;
 const t = value as Trip;
 return typeof t.id === 'string' && typeof t.name === 'string' && !!t.preferences && Array.isArray(t.preferences.interests) && typeof t.preferences.duration === 'string' && typeof t.preferences.pace === 'string' && typeof t.preferences.party === 'string' && typeof t.preferences.start === 'string' && Array.isArray(t.days) && t.days.length > 0 && t.days.every(d => d && typeof d.title === 'string' && Array.isArray(d.stops) && d.stops.every(stop => stop && typeof stop.id === 'string' && typeof stop.visited === 'boolean'));
}

// Returns null instead of mutating the itinerary if either reference is invalid.
export function addPlaceToTrip(trip: Trip, day: number, placeId: string): Trip | null {
 if (!Number.isInteger(day) || !trip.days[day] || !places.some(p => p.id === placeId)) return null;
 return { ...trip, updatedAt: new Date().toISOString(), days: trip.days.map((d, i) => i === day ? { ...d, stops: [...d.stops, { id: placeId, visited: false }] } : d) };
}
