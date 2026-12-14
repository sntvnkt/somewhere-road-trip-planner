/* eslint-disable @typescript-eslint/no-require-imports -- This test runs against CommonJS-compiled TypeScript. */
const assert = require('node:assert/strict');
const { places } = require('../.qa-build/data.js');
const { generateTrip } = require('../.qa-build/planner.js');
const { addPlaceToTrip, isValidTrip } = require('../.qa-build/trips.js');
const preferences = {duration:'3 days',interests:['Wineries'],pace:'Balanced',party:'Couple',start:'Margaret River'};
const trip = generateTrip(preferences);
assert.equal(new Set(places.map(p=>p.id)).size, places.length);
assert.ok(places.every(p=>p.id && p.name && p.image && p.description && p.location && p.duration && p.why));
assert.ok(isValidTrip(JSON.parse(JSON.stringify(trip))));
assert.equal(isValidTrip({days:'bad'}),false);
for (const place of places) {
 const updated=addPlaceToTrip(trip,1,place.id);
 assert.equal(updated.days[1].stops.at(-1).id,place.id);
 assert.equal(updated.days[1].stops.at(-1).visited,false);
 assert.equal(trip.days[1].stops.length+1,updated.days[1].stops.length);
 assert.notEqual(updated.days[1],trip.days[1]);
}
assert.equal(addPlaceToTrip(trip,99,places[0].id),null);
assert.equal(addPlaceToTrip(trip,0,'invalid-place'),null);
assert.equal(addPlaceToTrip(trip,0.5,places[0].id),null);
console.log(`Passed: data integrity and add-to-trip for all ${places.length} destinations; invalid data and invalid references rejected.`);
