import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { parseFeed, mergeMeetRows } from '../src/lib/meets/radarFeed.ts';

const now = Date.parse("2026-12-25T10:00:00+02:00");
const fixture = {
  status:"verified", key:"cy-fixture", country:"CY", type:"group_drive",
  start:"2026-12-29T17:00:00+02:00", end:null, verifiedAt:"2026-12-25",
  title:"Club drive", titleEl:"Βόλτα συλλόγου", organizer:"Club example",
  venue:"Test venue", venueEl:"Χώρος δοκιμής", city:"Paphos",
  summary:"A public drive from the city centre to the harbour.",
  summaryEl:"Δημόσια βόλτα από το κέντρο της πόλης προς το λιμάνι.",
  source:"https://www.paphosclassicvehicleclub.com/calendar",
};
const parse = (...events) => parseFeed({version:1,events},now);
const [cy] = parse(fixture).events;
assert.equal(cy.timezone,"Asia/Nicosia");
assert.equal(cy.starts_at,"2026-12-29T15:00:00.000Z");
assert.equal(cy.latitude,null);
const de={...fixture, country:"DE", key:"de-test", source:"https://www.messe-erfurt.de/calendar", start:"2027-07-07T10:00:00+02:00"};
const gr={...fixture, country:"GR", key:"gr-test", source:"https://jaguarclub.gr/calendar", start:"2027-07-07T10:00:00+03:00"};
const all = parse(de,fixture,gr);
assert.deepEqual(all.events.map(row=>row.country_code),["CY","GR","DE"]);
assert.equal(all.events[2].starts_at,"2027-07-07T08:00:00.000Z");
assert.equal(parse({...de, start:"2027-03-28T02:30:00+01:00"}).excluded,1);
for(const fail of [
  {status:"cancelled"},{status:"unconfirmed"},{country:"FR"},{country:"GR",key:"gr-other"},
  {start:"2026-12-24T05:30:00+02:00"},{start:"2026-12-26T05:30:00+01:00"},
  {end:fixture.start},{end:"2026-12-27T18:00:00+02:00"},{start:"2027-02-29T10:00:00+02:00"},
  {verifiedAt:"2026-12-15"},{verifiedAt:"2026-12-26"},{point:[0,0,fixture.source]},
  {source:"https://paphosclassicvehicleclub.com.evil.example/a"},{source:"javascript:alert(1)"},
  {source:"https://evil.example@paphosclassicvehicleclub.com/a"},{source:""},{titleEl:""},{venue:"TBD"},{summary:"<script>alert(1)</script>"}
]) assert.equal(parse({...fixture,...fail}).excluded,1, JSON.stringify(fail));
assert.equal(parse(fixture,{...fixture,status:"cancelled"}).events.length,0);
assert.equal(parse(fixture,{...fixture,key:"cy-other"}).events.length,1);
assert.equal(parse(fixture,{...fixture,key:"cy-next",start:"2026-12-30T17:00:00+02:00"}).events.length,2);
const reviewed={...cy,id:"reviewed",public_slug:"club-drive"};
assert.deepEqual(mergeMeetRows([reviewed],[cy]),[reviewed]);
assert.throws(()=>parseFeed({version:2,events:[]}));
assert.throws(()=>parseFeed({version:1,events:Array(1001).fill(null)}));
if(process.argv[2]) {
  const result=parseFeed(JSON.parse(readFileSync(process.argv[2],"utf8")));
  console.log({included:result.events.map(row=>row.public_slug),excluded:result.excluded});
  assert.equal(result.excluded,0);
}
console.log("Daily NOXA calendar checks passed.");
