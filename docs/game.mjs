import {MINE_RAW} from './mine-bank.mjs';
export const TIERS=[0,10,15,30,60,85,100];
export const LABELS={0:'Miss',10:'Plankton',15:'Too Clever',30:'Schooler',60:'Rare',85:'Deep Cut',100:'One in a Krillion'};
// Original practice questions and editorial rarity estimates, not official statistics.
export const BANK=[
['Name a country whose English name starts with M.','Mexico:10,Morocco:30,Malaysia:30,Madagascar:60,Malta:60,Mauritania:85,Marshall Islands:100,Micronesia:85,Malawi:85,Mali:60,Mozambique:60,Montenegro:85,Moldova:85,Monaco:60,Mongolia:30,Myanmar:60,Maldives:60,Mauritius:85,North Macedonia:0'],
['Name a chemical element with a one-letter symbol.','Hydrogen:10,Oxygen:10,Carbon:30,Nitrogen:30,Sulfur|Sulphur:60,Phosphorus:60,Fluorine:60,Boron:85,Potassium:85,Iodine:85,Tungsten|Wolfram:100,Uranium:60,Yttrium:100,Vanadium:85'],
['Name a playable character in Mario Kart 8 Deluxe.','Mario:10,Luigi:10,Peach|Princess Peach:30,Bowser:30,Yoshi:30,Toad:30,Link:60,Isabelle:60,King Boo:60,Dry Bones:85,Lakitu:85,Petey Piranha:85,Pauline:60,Peachette:100,Metal Mario:60,Gold Mario:85,Birdo:60'],
['Name a planet in our solar system.','Earth:10,Mars:10,Jupiter:30,Saturn:30,Venus:60,Neptune:60,Uranus:60,Mercury:85'],
['Name a mammal that lays eggs.','Platypus:10,Echidna:30,Short-beaked echidna:60,Western long-beaked echidna:85,Eastern long-beaked echidna:85,Sir David’s long-beaked echidna|Attenborough long-beaked echidna:100'],
['Name a US state that borders Canada.','Alaska:10,New York:30,Washington:30,Michigan:30,Minnesota:60,Maine:60,Montana:60,Idaho:85,North Dakota:85,Vermont:85,New Hampshire:100,Ohio:85,Pennsylvania:85'],
['Name a language that uses the Cyrillic alphabet.','Russian:10,Ukrainian:30,Bulgarian:30,Serbian:60,Belarusian:60,Macedonian:85,Kyrgyz:85,Tajik:85,Mongolian:85,Abkhaz:100,Buryat:100'],
['Name a chess piece, other than a pawn.','King:10,Queen:10,Knight:30,Bishop:30,Rook|Castle:60'],
['Name a Minecraft ore block found in the Overworld.','Diamond ore|Diamond:10,Coal ore|Coal:30,Iron ore|Iron:30,Gold ore|Gold:30,Copper ore|Copper:60,Redstone ore|Redstone:60,Lapis lazuli ore|Lapis|Lapis ore:60,Emerald ore|Emerald:85,Deepslate emerald ore:100,Deepslate coal ore:85,Deepslate copper ore:85'],
['Name a moon of Jupiter.','Europa:10,Io:30,Ganymede:30,Callisto:60,Amalthea:85,Himalia:85,Elara:100,Thebe:100,Metis:100,Adrastea:100'],
['Name a country that borders Germany.','France:10,Poland:30,Netherlands|The Netherlands:30,Austria:30,Switzerland:60,Belgium:60,Denmark:60,Czechia|Czech Republic:85,Luxembourg:85'],
['Name a programming language.','Python:10,Java:10,JavaScript|JS:30,C:30,C++:30,C#:30,Rust:60,Go|Golang:60,Ruby:60,Lua:60,Haskell:85,COBOL:85,Fortran:85,Prolog:100,Erlang:100,OCaml:100'],
['Name a citrus fruit.','Orange:10,Lemon:10,Lime:30,Grapefruit:30,Mandarin:60,Tangerine:60,Pomelo:85,Yuzu:85,Kumquat:85,Bergamot:100,Calamansi:100'],
['Name a musical instrument with strings.','Guitar:10,Violin:10,Cello:30,Harp:30,Bass guitar:30,Viola:60,Banjo:60,Mandolin:60,Sitar:85,Koto:85,Erhu:85,Nyckelharpa:100,Hardanger fiddle:100'],
['Name a sovereign country in South America.','Brazil:10,Argentina:10,Chile:30,Colombia:30,Peru:30,Ecuador:60,Bolivia:60,Uruguay:60,Paraguay:85,Venezuela:60,Guyana:85,Suriname:100'],
['Name a bird that cannot fly.','Penguin:10,Ostrich:10,Emu:30,Kiwi:60,Cassowary:60,Rhea:85,Kakapo|Kākāpō:85,Takahe|Takahē:100,Flightless cormorant:100'],
['Name a Pokémon from the original 151.','Pikachu:10,Charizard:10,Bulbasaur:30,Squirtle:30,Mewtwo:30,Eevee:30,Snorlax:60,Ditto:60,Farfetch’d|Farfetchd:85,Omanyte:85,Kabutops:85,Tangela:85,Seel:85,Exeggcute:100,Weepinbell:100,Parasect:100'],
['Name an SI base unit.','Metre|Meter:10,Second:10,Kilogram:30,Ampere|Amp:60,Kelvin:60,Mole:85,Candela:100'],
['Name a traditional English-language month with 31 days.','January:10,March:30,May:30,July:30,August:60,October:60,December:60'],
['Name a member of the cat family (Felidae).','Lion:10,Tiger:10,Domestic cat|Cat:30,Leopard:30,Cheetah:30,Jaguar:60,Puma|Cougar|Mountain lion:60,Lynx:60,Caracal:85,Serval:85,Ocelot:85,Manul|Pallas cat:100,Margay:100'],
['Name a major ocean on Earth.','Pacific|Pacific Ocean:10,Atlantic|Atlantic Ocean:10,Indian|Indian Ocean:30,Arctic|Arctic Ocean:60,Southern|Southern Ocean|Antarctic Ocean:85']
].map(([text,raw],id)=>({id,text,answers:raw.split(',').map(row=>{const [s,score]=row.split(':');return {names:s.split('|'),points:Number(score)}}).filter(x=>x.points)}));
export const MINE_START=BANK.length;
export const MINE_TIERS={3:5,5:8,9:12,18:17,26:23,30:30};
export const mineTier=p=>p===30?'One in a Minellion':p>=20?'Mythic':p>=16?'Legendary':p>=12?'Rare':p>=8?'Uncommon':p>=5?'Basic': 'No find';
BANK.push(...MINE_RAW.map(([text,raw],i)=>({id:MINE_START+i,text:'Minecraft: '+text,answers:raw.split(',').map(row=>{const [s,score]=row.split(':');return {names:s.split('|'),points:MINE_TIERS[Number(score)]||0}}).filter(x=>x.points)})));
export const isMineMode=mode=>['mine-daily','mine-unlimited','creeper'].includes(mode);
export const norm=s=>String(s??'').toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/\+/g,'plus').replace(/#/g,'sharp').replace(/[^a-z0-9]/g,'');
function distance(a,b){let row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]!==b[j-1]));row=next}return row[b.length]}
export function check(id,answer){const a=norm(answer);if(!a)return {points:0,canonical:'',source:'pass'};const list=BANK[id].answers;const exact=list.find(r=>r.names.some(n=>norm(n)===a));if(exact)return {points:exact.points,canonical:exact.names[0],source:'list'};if(a.length>=5){const near=list.filter(r=>r.names.some(n=>distance(a,norm(n))===1));if(near.length===1)return {points:near[0].points,canonical:near[0].names[0],source:'typo'}}return {points:0,canonical:'',source:'unrecognized'}}
export function draw(seed,mine=false){const ids=BANK.filter(q=>mine?q.id>=MINE_START:q.id<MINE_START).map(q=>q.id);let s=seed>>>0;for(let i=ids.length-1;i>0;i--){s=(Math.imul(s,1664525)+1013904223)>>>0;const j=s%(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}return ids.slice(0,7)}
export const dailySeed=()=>Math.floor(Date.now()/86400000);

export const MINE_EPOCH=Math.floor(Date.UTC(2026,10,30)/86400000);
export const mineDigSeed=n=> (MINE_EPOCH+Math.max(1,Math.min(100000,Math.floor(Number(n)||1)))-1)>>>0;
