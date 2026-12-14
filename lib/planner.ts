import { places } from './data';
export type Preferences = { duration: string; interests: string[]; pace: string; party: string; start: string };
export type Stop = { id: string; visited: boolean };
export type Day = { title: string; stops: Stop[] };
export type Trip = { id: string; name: string; preferences: Preferences; days: Day[]; updatedAt: string };
const dayCount: Record<string,number> = {'1 day':1,'2 days':2,'3 days':3,'4–5 days':5,'6–7 days':7};
export function generateTrip(preferences: Preferences, variation = 0): Trip {
 const count = dayCount[preferences.duration] || 3;
 const perDay = preferences.pace === 'Relaxed' ? 3 : preferences.pace === 'Packed' ? 5 : 4;
 const used = new Set<string>();
 const days:Day[] = Array.from({length:count}, (_, day) => {
  const periods = perDay === 3 ? ['Morning','Afternoon','Evening'] : perDay === 4 ? ['Morning','Afternoon','Afternoon','Evening'] : ['Morning','Morning','Afternoon','Afternoon','Evening'];
  const stops = periods.map((period, index) => {
   if (used.size === places.length) used.clear();
   const ranked = places.filter(x => !used.has(x.id)).map((place, i) => {
    const matching = place.interests.filter(x => preferences.interests.includes(x)).length;
    const periodMatch = place.periods.includes(period as 'Morning'|'Afternoon'|'Evening') ? 3 : -2;
    const startBonus = day === 0 && place.location === preferences.start ? 2 : 0;
    const partyCategories: Record<string, string[]> = { Family: ['Beaches','Nature','Attractions'], Couple: ['Wineries','Restaurants'], Friends: ['Adventure','Wineries'], Solo: ['Cafes','Nature'] };
    const partyBonus = partyCategories[preferences.party]?.includes(place.category) ? 2 : 0;
    return {place, score: matching * 4 + periodMatch + startBonus + partyBonus + ((i * 13 + day * 7 + index * 3 + variation * 11) % 17) / 17};
   }).sort((a,b) => b.score-a.score);
   const chosen = ranked[0]?.place;
   if (!chosen) return null;
   used.add(chosen.id); return {id:chosen.id, visited:false};
  }).filter((x):x is Stop => x !== null);
  return {title: ['The journey begins','A taste of the region','Coast and country','A little further afield','The scenic route','Room to wander','One last look'][day], stops};
 });
 return {id: crypto.randomUUID(), name: 'My Margaret River trip', preferences, days, updatedAt:new Date().toISOString()};
}
