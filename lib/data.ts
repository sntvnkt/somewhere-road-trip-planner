export type Category = 'Beaches' | 'Wineries' | 'Cafes' | 'Restaurants' | 'Nature' | 'Attractions' | 'Adventure';
export type Place = { id: string; name: string; category: Category; location: string; duration: string; description: string; why: string; image: string; interests: string[]; periods: ('Morning' | 'Afternoon' | 'Evening')[] };
const coast = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85';
const wine = 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1200&q=85';
const forest = 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85';
const food = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85';
const coffee = 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85';
const surf = 'https://images.unsplash.com/photo-1455729552865-3658a5d39692?auto=format&fit=crop&w=1200&q=85';
const p = (id:string,name:string,category:Category,location:string,duration:string,description:string,why:string,image:string,interests:string[],periods:Place['periods']):Place => ({id,name,category,location,duration,description,why,image,interests,periods});
// Original demo editorial content. Check opening hours, access and suitability before travelling.
export const places: Place[] = [
 p('hammelin','Hamelin Bay','Beaches','Hamelin Bay','1–2 hours','A long sweep of pale sand and impossibly clear water.','Come for an unhurried beach walk and a little ocean air.',coast,['Beaches and coastline','Relaxation'],['Morning','Afternoon']),
 p('meelup','Meelup Beach','Beaches','Dunsborough','1–2 hours','A sheltered bay made for a slow morning by the water.','Its calm, clear shallows are a lovely change of pace.',coast,['Beaches and coastline','Relaxation'],['Morning','Afternoon']),
 p('prevelly','Surfers Point','Beaches','Prevelly','45–60 min','Watch the Indian Ocean roll in from this wild coastal lookout.','Big views and a beautiful spot to catch the last light.',surf,['Beaches and coastline','Adventure'],['Afternoon','Evening']),
 p('smiths','Smiths Beach','Beaches','Yallingup','1–2 hours','A wide, open beach framed by coastal heath.','Take the scenic route and linger over the view.',surf,['Beaches and coastline','Relaxation'],['Morning','Afternoon']),
 p('voyager','Voyager Estate','Wineries','Margaret River','1–2 hours','A vineyard stop with gardens and a considered tasting experience.','A memorable introduction to the region’s wine country.',wine,['Wineries','Food and restaurants'],['Afternoon']),
 p('leeuwin','Leeuwin Estate','Wineries','Witchcliffe','1–2 hours','A tranquil estate where wine, art and landscape meet.','Set aside time to savour the setting.',wine,['Wineries','Food and restaurants'],['Afternoon']),
 p('vasse','Vasse Felix','Wineries','Wilyabrup','1–2 hours','A classic Margaret River vineyard surrounded by rolling vines.','A thoughtful stop for wine and architecture lovers.',wine,['Wineries','Food and restaurants'],['Afternoon']),
 p('barnyard','Barnyard1978','Restaurants','Yallingup','1–2 hours','A relaxed countryside table with a distinctly local feel.','A leisurely lunch belongs on any good road trip.',food,['Food and restaurants','Relaxation'],['Afternoon','Evening']),
 p('miki','Miki’s Open Kitchen','Restaurants','Margaret River','1–2 hours','A small-town dinner stop with a creative spirit.','Make an evening of discovering something different.',food,['Food and restaurants'],['Evening']),
 p('settlers','Settlers Tavern','Restaurants','Margaret River','1–2 hours','An easy-going town centre stop for dinner.','A convenient, convivial finish to a day exploring.',food,['Food and restaurants','Local towns and shopping'],['Evening']),
 p('riversmith','Riversmith','Cafes','Margaret River','45–60 min','A welcoming place to start the day with coffee.','Ease into the morning before heading out of town.',coffee,['Food and restaurants','Local towns and shopping'],['Morning']),
 p('merchant','The Merchant & Maker','Cafes','Dunsborough','45–60 min','A relaxed coffee stop in the heart of Dunsborough.','A good excuse to explore the local streets on foot.',coffee,['Food and restaurants','Local towns and shopping'],['Morning']),
 p('boranup','Boranup Forest','Nature','Boranup','1–2 hours','Towering karri trees turn a simple drive into something special.','Pause amongst the trees and take the long way around.',forest,['Nature and forests','Relaxation'],['Morning','Afternoon']),
 p('canebrake','Canebrake Pool','Nature','Rosa Brook','1–2 hours','A peaceful riverside pocket for a picnic and a breather.','Trade the coast for a quieter side of the region.',forest,['Nature and forests','Relaxation'],['Morning','Afternoon']),
 p('cape','Cape Naturaliste Lighthouse','Attractions','Naturaliste','1–2 hours','A historic lighthouse above a dramatic stretch of coastline.','The coastal setting makes the journey worthwhile.',coast,['Beaches and coastline','Local towns and shopping'],['Morning','Afternoon']),
 p('busselton','Busselton Jetty','Attractions','Busselton','1–2 hours','A famously long jetty reaching into Geographe Bay.','An easy, iconic waterside wander.',coast,['Beaches and coastline','Local towns and shopping'],['Morning','Afternoon']),
 p('mammoth','Mammoth Cave','Attractions','Forest Grove','1–2 hours','Step below the forest into a remarkable limestone cave.','A different perspective on the landscape above.',forest,['Nature and forests','Adventure'],['Morning','Afternoon']),
 p('ngilgi','Ngilgi Cave','Attractions','Yallingup','1–2 hours','A subterranean adventure beneath the Leeuwin-Naturaliste ridge.','Discover the region beyond its beaches and vines.',forest,['Nature and forests','Adventure'],['Morning','Afternoon']),
 p('cape-track','Cape to Cape Track','Adventure','Cape Naturaliste','2–3 hours','Choose a manageable section of this spectacular coastal trail.','Walk between the ocean and the native bush.',surf,['Adventure','Nature and forests','Beaches and coastline'],['Morning','Afternoon']),
 p('canoe','Margaret River paddle','Adventure','Margaret River','2–3 hours','See the river from the water on a relaxed paddling outing.','A little adventure with a fresh view of the landscape.',forest,['Adventure','Nature and forests'],['Morning','Afternoon']),
 p('town','Margaret River town','Attractions','Margaret River','1–2 hours','Browse independent shops and settle in for a coffee.','Leave room for the little discoveries between stops.',coffee,['Local towns and shopping','Food and restaurants'],['Morning','Afternoon']),
];
export const interests = ['Beaches and coastline','Wineries','Food and restaurants','Nature and forests','Adventure','Relaxation','Local towns and shopping'];
export const categories: Category[] = ['Beaches','Wineries','Cafes','Restaurants','Nature','Attractions','Adventure'];
export const heroImage = 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=2200&q=90';
