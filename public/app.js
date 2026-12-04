"use strict";

/* Costume Closet: fully client-side costume idea generator and DIY planner.
   No API calls, no key, no Function. All data lives below. */

var HOME_ITEMS = [
  { id: "black-clothes", label: "Black clothes" },
  { id: "white-sheet", label: "White sheet" },
  { id: "cardboard", label: "Cardboard" },
  { id: "face-paint", label: "Face paint" },
  { id: "old-clothes", label: "Old clothes" },
  { id: "kitchen-items", label: "Kitchen items" },
  { id: "scissors", label: "Scissors" },
  { id: "glue-tape", label: "Glue and tape" },
  { id: "old-hat", label: "Old hat" },
  { id: "sunglasses", label: "Sunglasses" },
  { id: "towel", label: "Towel" },
  { id: "foil", label: "Foil" }
];

var BUDGET_CAPS = { free: 0, under10: 10, under25: 25, splurge: 999, any: 999 };

function svg(body) {
  return '<svg viewBox="0 0 96 96" aria-hidden="true">' + body + "</svg>";
}

var ART = {
  vampire: svg('<path d="M48 14 L86 78 Q66 66 48 78 Q30 66 10 78 Z" fill="#1d1030" stroke="#8b5cf6" stroke-width="2"/><path d="M48 14 L86 78 Q66 66 48 78 L48 14 Z" fill="#8b1a1a" opacity="0.55"/><circle cx="48" cy="38" r="14" fill="#f3e9d2"/><path d="M40 36 L44 36 M52 36 L56 36" stroke="#1d1030" stroke-width="2"/><path d="M42 46 L46 52 L50 46 L54 52" fill="#fff" stroke="#1d1030" stroke-width="1"/>'),
  witch: svg('<path d="M48 8 L60 44 L84 48 L12 48 L36 44 Z" fill="#1d1030" stroke="#8b5cf6" stroke-width="2"/><rect x="34" y="40" width="28" height="7" fill="#f5a623"/><circle cx="48" cy="62" r="14" fill="#f3e9d2"/><path d="M40 60 L44 60 M52 60 L56 60" stroke="#1d1030" stroke-width="2"/><path d="M42 68 Q48 72 54 68" stroke="#1d1030" stroke-width="2" fill="none"/>'),
  zombie: svg('<circle cx="48" cy="48" r="26" fill="#a3b86b"/><path d="M28 38 Q34 26 48 26 Q66 26 70 40 L64 34 Q58 30 48 30 Q36 30 30 40 Z" fill="#3f2a14"/><circle cx="40" cy="48" r="4" fill="#1d1030"/><circle cx="56" cy="48" r="4" fill="#1d1030"/><path d="M38 62 Q48 58 58 62 L54 68 Q48 66 42 68 Z" fill="#1d1030"/>'),
  ghost: svg('<path d="M48 12 C28 12 20 30 20 52 L20 80 L30 70 L38 80 L48 70 L58 80 L66 70 L76 80 L76 52 C76 30 68 12 48 12 Z" fill="#f3e9d2" stroke="#8b5cf6" stroke-width="2"/><circle cx="40" cy="44" r="5" fill="#1d1030"/><circle cx="56" cy="44" r="5" fill="#1d1030"/><ellipse cx="48" cy="60" rx="5" ry="7" fill="#1d1030"/>'),
  pirate: svg('<path d="M14 44 Q48 14 82 44 Q66 34 48 36 Q30 34 14 44 Z" fill="#1d1030" stroke="#f5a623" stroke-width="2"/><circle cx="48" cy="60" r="16" fill="#f3e9d2"/><circle cx="42" cy="58" r="4" fill="#1d1030"/><path d="M52 52 L66 66" stroke="#1d1030" stroke-width="2"/><path d="M40 70 Q48 74 56 70" stroke="#1d1030" stroke-width="2" fill="none"/><circle cx="64" cy="72" r="3" fill="#f5a623"/>'),
  superhero: svg('<path d="M48 20 L88 84 Q66 72 48 84 Q30 72 8 84 Z" fill="#dc2626"/><path d="M30 34 L66 34 L62 46 L34 46 Z" fill="#1d4ed8"/><circle cx="40" cy="40" r="3" fill="#f3e9d2"/><circle cx="56" cy="40" r="3" fill="#f3e9d2"/><path d="M44 52 L48 56 L52 52" stroke="#f3e9d2" stroke-width="2" fill="none"/>'),
  clown: svg('<circle cx="26" cy="30" r="10" fill="#db2777"/><circle cx="70" cy="30" r="10" fill="#f5a623"/><circle cx="48" cy="20" r="10" fill="#8b5cf6"/><circle cx="48" cy="50" r="24" fill="#f3e9d2"/><circle cx="40" cy="48" r="4" fill="#1d1030"/><circle cx="56" cy="48" r="4" fill="#1d1030"/><circle cx="48" cy="56" r="6" fill="#dc2626"/><path d="M36 64 Q48 72 60 64" stroke="#dc2626" stroke-width="2" fill="none"/>'),
  skeleton: svg('<ellipse cx="48" cy="38" rx="20" ry="22" fill="#f3e9d2"/><circle cx="41" cy="34" r="5" fill="#1d1030"/><circle cx="55" cy="34" r="5" fill="#1d1030"/><path d="M46 44 L48 50 L50 44" stroke="#1d1030" stroke-width="2" fill="none"/><rect x="40" y="58" width="16" height="12" rx="3" fill="#f3e9d2"/><path d="M44 58 L44 70 M48 58 L48 70 M52 58 L52 70" stroke="#1d1030" stroke-width="1.5"/>'),
  cat: svg('<path d="M30 34 L26 12 L46 24 Z M66 34 L70 12 L50 24 Z" fill="#1d1030"/><circle cx="48" cy="52" r="26" fill="#1d1030"/><circle cx="39" cy="50" r="4" fill="#a3e635"/><circle cx="57" cy="50" r="4" fill="#a3e635"/><path d="M48 58 L44 62 L52 62 Z" fill="#f5a623"/><path d="M36 64 Q48 70 60 64" stroke="#f3e9d2" stroke-width="2" fill="none"/>'),
  pumpkin: svg('<ellipse cx="48" cy="54" rx="34" ry="28" fill="#f5a623"/><path d="M48 26 L48 54 M32 30 Q30 54 34 78 M64 30 Q66 54 62 78" stroke="#d97b06" stroke-width="2" fill="none"/><rect x="44" y="18" width="8" height="12" rx="2" fill="#2f6f3a"/><path d="M36 48 L42 44 L44 52 Z M60 44 L66 48 L58 52 Z" fill="#1d1030"/><path d="M36 62 Q48 70 60 62 Q54 66 48 66 Q42 66 36 62 Z" fill="#1d1030"/>'),
  scarecrow: svg('<path d="M48 10 L62 40 L84 44 L12 44 L34 40 Z" fill="#d97b06"/><rect x="34" y="38" width="28" height="6" fill="#f5a623"/><circle cx="48" cy="60" r="18" fill="#f3e9d2"/><circle cx="41" cy="58" r="3" fill="#1d1030"/><circle cx="55" cy="58" r="3" fill="#1d1030"/><path d="M38 66 L58 66" stroke="#1d1030" stroke-width="2" stroke-dasharray="3 3"/><path d="M48 72 L48 80" stroke="#d97b06" stroke-width="4"/>'),
  robot: svg('<rect x="24" y="28" width="48" height="44" rx="6" fill="#94a3b8" stroke="#8b5cf6" stroke-width="2"/><circle cx="40" cy="46" r="5" fill="#f5a623"/><circle cx="56" cy="46" r="5" fill="#f5a623"/><path d="M40 60 L56 60" stroke="#1d1030" stroke-width="3"/><rect x="44" y="12" width="8" height="16" fill="#8b5cf6"/><circle cx="48" cy="10" r="5" fill="#f5a623"/><path d="M24 44 L12 44 M72 44 L84 44" stroke="#94a3b8" stroke-width="4"/>'),
  scientist: svg('<circle cx="48" cy="38" r="18" fill="#f3e9d2"/><path d="M32 30 Q48 14 64 30 Q58 22 48 22 Q38 22 32 30 Z" fill="#e5e7eb"/><circle cx="41" cy="38" r="4" fill="#1d1030"/><circle cx="55" cy="38" r="4" fill="#1d1030"/><path d="M40 50 Q48 54 56 50" stroke="#1d1030" stroke-width="2" fill="none"/><path d="M44 56 L40 78 L56 78 L52 56 Z" fill="#a3e635" opacity="0.8"/><path d="M44 66 L52 66" stroke="#1d1030" stroke-width="2"/>'),
  spider: svg('<circle cx="48" cy="52" r="20" fill="#1d1030" stroke="#8b5cf6" stroke-width="2"/><circle cx="41" cy="48" r="4" fill="#dc2626"/><circle cx="55" cy="48" r="4" fill="#dc2626"/><path d="M30 44 L14 30 M32 56 L12 56 M30 62 L16 76 M66 44 L82 30 M64 56 L84 56 M66 62 L80 76" stroke="#1d1030" stroke-width="3"/><path d="M40 60 Q48 64 56 60" stroke="#f3e9d2" stroke-width="2" fill="none"/>'),
  bat: svg('<path d="M10 48 Q28 20 48 40 Q68 20 86 48 Q72 40 64 56 Q56 44 48 56 Q40 44 32 56 Q24 40 10 48 Z" fill="#1d1030" stroke="#8b5cf6" stroke-width="2"/><circle cx="48" cy="46" r="12" fill="#1d1030"/><circle cx="44" cy="44" r="2" fill="#dc2626"/><circle cx="52" cy="44" r="2" fill="#dc2626"/><path d="M44 50 L48 54 L52 50" stroke="#f3e9d2" stroke-width="1.5" fill="none"/>'),
  fairy: svg('<ellipse cx="26" cy="40" rx="14" ry="22" fill="#8b5cf6" opacity="0.55" transform="rotate(-20 26 40)"/><ellipse cx="70" cy="40" rx="14" ry="22" fill="#8b5cf6" opacity="0.55" transform="rotate(20 70 40)"/><circle cx="48" cy="44" r="16" fill="#f3e9d2"/><circle cx="42" cy="42" r="3" fill="#1d1030"/><circle cx="54" cy="42" r="3" fill="#1d1030"/><path d="M42 52 Q48 56 54 52" stroke="#1d1030" stroke-width="2" fill="none"/><path d="M48 60 L40 84 L56 84 Z" fill="#f5a623"/>'),
  angel: svg('<ellipse cx="28" cy="44" rx="12" ry="24" fill="#f3e9d2" opacity="0.8" transform="rotate(-20 28 44)"/><ellipse cx="68" cy="44" rx="12" ry="24" fill="#f3e9d2" opacity="0.8" transform="rotate(20 68 44)"/><circle cx="48" cy="42" r="16" fill="#f3e9d2"/><circle cx="42" cy="40" r="3" fill="#1d1030"/><circle cx="54" cy="40" r="3" fill="#1d1030"/><path d="M42 50 Q48 54 54 50" stroke="#1d1030" stroke-width="2" fill="none"/><ellipse cx="48" cy="16" rx="14" ry="4" fill="none" stroke="#f5a623" stroke-width="3"/>'),
  devil: svg('<path d="M30 26 L26 6 L44 20 Z M66 26 L70 6 L52 20 Z" fill="#dc2626"/><circle cx="48" cy="48" r="24" fill="#dc2626"/><circle cx="40" cy="46" r="4" fill="#1d1030"/><circle cx="56" cy="46" r="4" fill="#1d1030"/><path d="M38 58 L48 64 L58 58" stroke="#1d1030" stroke-width="2" fill="none"/><path d="M48 70 L48 84" stroke="#dc2626" stroke-width="3"/>'),
  werewolf: svg('<path d="M28 32 L24 10 L44 22 Z M68 32 L72 10 L52 22 Z" fill="#6b4a2b"/><circle cx="48" cy="50" r="26" fill="#8a6d4b"/><circle cx="39" cy="46" r="4" fill="#f5a623"/><circle cx="57" cy="46" r="4" fill="#f5a623"/><ellipse cx="48" cy="60" rx="8" ry="6" fill="#1d1030"/><path d="M40 62 L44 66 L48 62 L52 66 L56 62" stroke="#fff" stroke-width="1.5" fill="none"/>'),
  frankenstein: svg('<rect x="28" y="18" width="40" height="16" rx="4" fill="#1d1030"/><circle cx="48" cy="48" r="24" fill="#a3b86b"/><path d="M28 40 Q48 30 68 40 L68 34 Q48 24 28 34 Z" fill="#1d1030"/><circle cx="40" cy="48" r="3" fill="#1d1030"/><circle cx="56" cy="48" r="3" fill="#1d1030"/><path d="M38 62 L58 62" stroke="#1d1030" stroke-width="3"/><path d="M24 48 L20 48 M72 48 L76 48" stroke="#94a3b8" stroke-width="3"/>'),
  tourist: svg('<circle cx="48" cy="42" r="18" fill="#f3e9d2"/><path d="M30 40 Q48 22 66 40 L66 34 Q48 16 30 34 Z" fill="#f5a623"/><circle cx="40" cy="42" r="4" fill="#1d1030"/><circle cx="56" cy="42" r="4" fill="#1d1030"/><path d="M40 52 Q48 56 56 52" stroke="#1d1030" stroke-width="2" fill="none"/><rect x="38" y="66" width="20" height="14" rx="3" fill="#8b5cf6"/><circle cx="48" cy="73" r="4" fill="#1d1030"/>'),
  mime: svg('<circle cx="48" cy="42" r="20" fill="#f3e9d2"/><path d="M28 34 Q48 22 68 34 L68 28 Q48 16 28 28 Z" fill="#1d1030"/><circle cx="40" cy="42" r="3" fill="#1d1030"/><circle cx="56" cy="42" r="3" fill="#1d1030"/><path d="M42 52 Q48 50 54 52" stroke="#dc2626" stroke-width="2" fill="none"/><path d="M30 68 L66 68 M34 76 L62 76" stroke="#1d1030" stroke-width="6"/>'),
  ninja: svg('<circle cx="48" cy="46" r="22" fill="#1d1030" stroke="#8b5cf6" stroke-width="2"/><rect x="30" y="40" width="36" height="10" rx="5" fill="#f3e9d2"/><circle cx="40" cy="45" r="2" fill="#1d1030"/><circle cx="56" cy="45" r="2" fill="#1d1030"/><path d="M38 62 L58 62 L54 70 L42 70 Z" fill="#dc2626"/>'),
  cowboy: svg('<path d="M20 36 Q48 12 76 36 L70 44 Q48 30 26 44 Z" fill="#8a6d4b"/><circle cx="48" cy="58" r="18" fill="#f3e9d2"/><circle cx="41" cy="56" r="3" fill="#1d1030"/><circle cx="55" cy="56" r="3" fill="#1d1030"/><path d="M40 66 Q48 70 56 66" stroke="#1d1030" stroke-width="2" fill="none"/><path d="M44 76 L52 76" stroke="#8a6d4b" stroke-width="4"/>'),
  chef: svg('<ellipse cx="48" cy="26" rx="24" ry="14" fill="#f3e9d2"/><rect x="28" y="30" width="40" height="8" rx="4" fill="#f3e9d2"/><circle cx="48" cy="54" r="18" fill="#f3e9d2"/><circle cx="41" cy="52" r="3" fill="#1d1030"/><circle cx="55" cy="52" r="3" fill="#1d1030"/><path d="M40 62 Q48 66 56 62" stroke="#1d1030" stroke-width="2" fill="none"/><path d="M38 76 L58 76" stroke="#f5a623" stroke-width="4"/>'),
  wizard: svg('<path d="M48 6 L62 44 L86 48 L10 48 L34 44 Z" fill="#6d28d9" stroke="#f5a623" stroke-width="2"/><circle cx="48" cy="62" r="14" fill="#f3e9d2"/><circle cx="42" cy="60" r="3" fill="#1d1030"/><circle cx="54" cy="60" r="3" fill="#1d1030"/><path d="M42 68 Q48 72 54 68" stroke="#1d1030" stroke-width="2" fill="none"/><circle cx="78" cy="20" r="3" fill="#f5a623"/>'),
  bee: svg('<ellipse cx="48" cy="52" rx="24" ry="20" fill="#f5a623"/><path d="M34 34 L36 70 M48 32 L48 72 M62 34 L60 70" stroke="#1d1030" stroke-width="5"/><ellipse cx="30" cy="28" rx="12" ry="8" fill="#f3e9d2" opacity="0.8" transform="rotate(-30 30 28)"/><ellipse cx="66" cy="28" rx="12" ry="8" fill="#f3e9d2" opacity="0.8" transform="rotate(30 66 28)"/><circle cx="40" cy="50" r="3" fill="#1d1030"/><circle cx="56" cy="50" r="3" fill="#1d1030"/>')
};

/* Costume data. costUsd is the estimated extra spend, not counting items
   the user already has. budget is the matching budget label. */
var COSTUMES = [
  { id: "ghost", name: "Classic Ghost", vibe: "classic", budget: "free", difficulty: "easy", costUsd: 0, timeMin: 20,
    items: ["white-sheet", "scissors"], art: "ghost",
    description: "The one everyone knows. A sheet, two eye holes, instant ghost.",
    materials: [{ id: "sheet", label: "White sheet (old or spare)" }, { id: "scissors", label: "Scissors" }, { id: "marker", label: "Dark marker for the eyes" }],
    steps: ["Lay the sheet over your head and mark where your eyes sit.", "Take it off and cut two eye holes, small at first.", "Put it back on and check you can see clearly.", "Draw a spooky mouth with the marker if you like.", "Wear dark clothes underneath so arms and legs blend in."] },
  { id: "mummy", name: "Mummy", vibe: "spooky", budget: "free", difficulty: "easy", costUsd: 0, timeMin: 30,
    items: ["old-clothes", "white-sheet"], art: "ghost",
    description: "Wrap yourself in torn strips and shuffle. Ancient, cheap, and very effective.",
    materials: [{ id: "sheet", label: "Old white sheet or old white clothes" }, { id: "scissors", label: "Scissors" }, { id: "tape", label: "Tape to hold loose strips" }],
    steps: ["Cut the sheet into long strips about 8 cm wide.", "Wear old clothes as a base layer.", "Wrap the strips around arms, legs, and torso, overlapping each layer.", "Leave gaps so it looks old and torn, not neat.", "Tape loose ends down and smudge a little dirt on the strips."] },
  { id: "witch", name: "Witch", vibe: "classic", budget: "under10", difficulty: "easy", costUsd: 6, timeMin: 30,
    items: ["black-clothes", "cardboard", "face-paint"], art: "witch",
    description: "Black dress, pointy hat, green face. The classic that never fails.",
    materials: [{ id: "black", label: "Black dress or black clothes" }, { id: "cardboard", label: "Cardboard for the hat" }, { id: "paint", label: "Green face paint" }, { id: "glue", label: "Glue and tape" }],
    steps: ["Roll cardboard into a cone and tape it, then cut a wide round brim.", "Glue the cone to the brim and paint the hat black.", "Put on black clothes and add a belt or scarf at the waist.", "Paint your face green and add a dark lip.", "Carry a stick as a broom handle if you have one."] },
  { id: "vampire", name: "Vampire", vibe: "spooky", budget: "under10", difficulty: "easy", costUsd: 8, timeMin: 25,
    items: ["black-clothes", "face-paint", "old-clothes"], art: "vampire",
    description: "Pale face, dark cape, sharp smile. Elegant and a little bit scary.",
    materials: [{ id: "black", label: "Black clothes" }, { id: "cape", label: "Old black cloth or curtain for the cape" }, { id: "paint", label: "White and red face paint" }, { id: "gel", label: "Hair gel to slick hair back" }],
    steps: ["Drape the black cloth as a cape and pin it at the shoulders.", "Paint your face pale white.", "Add red around the lips and two small fangs with red paint.", "Slick your hair back with gel.", "Practise the slow, calm vampire stare."] },
  { id: "zombie", name: "Zombie", vibe: "scary", budget: "free", difficulty: "easy", costUsd: 0, timeMin: 30,
    items: ["old-clothes", "face-paint"], art: "zombie",
    description: "Torn clothes, pale skin, slow walk. The cheapest scare in the book.",
    materials: [{ id: "old", label: "Old clothes you can rip" }, { id: "paint", label: "Face paint, white and dark" }, { id: "dirt", label: "A little dirt or cocoa powder for grime" }],
    steps: ["Rip and tear the old clothes at the edges.", "Rub dirt or cocoa powder into the fabric.", "Paint your face pale, then shade the eyes dark.", "Smear a little red at the mouth corner.", "Walk slow, arms out, and groan."] },
  { id: "skeleton", name: "Skeleton", vibe: "spooky", budget: "under10", difficulty: "medium", costUsd: 5, timeMin: 45,
    items: ["black-clothes", "face-paint"], art: "skeleton",
    description: "Black base, white bones, a face like a skull. Striking from across the room.",
    materials: [{ id: "black", label: "Black long sleeve top and trousers" }, { id: "paint", label: "White face paint" }, { id: "tape", label: "White tape or white paper strips for bones" }],
    steps: ["Wear all black as the base.", "Cut white tape into bone shapes and stick them on the arms, legs, and ribs.", "Paint your face white, then black around the eyes and nose.", "Draw teeth lines across the mouth.", "Check the bones in a mirror and fix any that peel."] },
  { id: "pirate", name: "Pirate", vibe: "classic", budget: "under10", difficulty: "easy", costUsd: 7, timeMin: 35,
    items: ["old-clothes", "cardboard", "kitchen-items"], art: "pirate",
    description: "Striped shirt, hat, and an eye patch. Arrr, ready for the party.",
    materials: [{ id: "shirt", label: "Striped shirt or old white shirt" }, { id: "cardboard", label: "Cardboard for the hat" }, { id: "patch", label: "Black cloth scrap and string for the eye patch" }, { id: "belt", label: "Belt or rope sash" }],
    steps: ["Cut a pirate hat shape from cardboard and tape the sides up.", "Wear the striped shirt with the belt as a sash.", "Make an eye patch from black cloth and string.", "Roll up one trouser leg and wear boots if you have them.", "Add a toy sword from cardboard if time allows."] },
  { id: "clown", name: "Clown", vibe: "funny", budget: "under10", difficulty: "medium", costUsd: 8, timeMin: 40,
    items: ["old-clothes", "face-paint"], art: "clown",
    description: "Big smile, bright colours, and a little bit creepy. Pick your side.",
    materials: [{ id: "bright", label: "Bright or mismatched old clothes" }, { id: "paint", label: "Face paint, white, red, and blue" }, { id: "balloons", label: "Balloons for hair puffs, or coloured paper" }],
    steps: ["Wear the brightest mismatched clothes you own.", "Paint your face white as a base.", "Add a big red smile and blue triangles over the eyes.", "Tie balloons or paper balls at the sides of your head.", "Practise the wide clown grin and the wave."] },
  { id: "cat", name: "Black Cat", vibe: "cute", budget: "free", difficulty: "easy", costUsd: 0, timeMin: 20,
    items: ["black-clothes", "face-paint", "cardboard"], art: "cat",
    description: "Black clothes, ears, whiskers. Cute, quick, and always in season.",
    materials: [{ id: "black", label: "Black clothes" }, { id: "cardboard", label: "Cardboard for the ears" }, { id: "paint", label: "Black face paint or eyeliner" }, { id: "band", label: "Hairband to hold the ears" }],
    steps: ["Cut two triangle ears from cardboard and paint them black.", "Tape or glue the ears to a hairband.", "Wear all black.", "Draw a small nose and whiskers with face paint.", "Add a tail from an old belt or rolled cloth."] },
  { id: "pumpkin", name: "Pumpkin", vibe: "cute", budget: "under10", difficulty: "easy", costUsd: 9, timeMin: 35,
    items: ["old-clothes", "face-paint"], art: "pumpkin",
    description: "Big orange smile, green stem. The friendliest costume in the room.",
    materials: [{ id: "orange", label: "Orange clothes or an orange sheet" }, { id: "paint", label: "Orange and black face paint" }, { id: "green", label: "Green paper or cloth for the stem" }],
    steps: ["Wear orange clothes, or wrap an orange sheet as a tunic.", "Paint your face orange.", "Draw triangle eyes and a wide grin in black.", "Make a small stem from green paper and wear it on a hairband.", "Add a green scarf as the vine if you have one."] },
  { id: "scarecrow", name: "Scarecrow", vibe: "classic", budget: "free", difficulty: "easy", costUsd: 0, timeMin: 30,
    items: ["old-clothes", "cardboard"], art: "scarecrow",
    description: "Plaid shirt, straw hat, stitched smile. Straight out of the cornfield.",
    materials: [{ id: "plaid", label: "Plaid or checked old shirt" }, { id: "hat", label: "Old hat" }, { id: "straw", label: "Dry grass, straw, or yellow paper strips" }, { id: "paint", label: "Face paint or marker for stitches" }],
    steps: ["Wear the plaid shirt with old jeans.", "Stuff straw or yellow paper strips at the cuffs and collar.", "Wear the old hat.", "Draw a stitched smile across your cheeks.", "Stand still in a corner, then move when nobody expects it."] },
  { id: "robot", name: "Robot", vibe: "funny", budget: "under25", difficulty: "medium", costUsd: 15, timeMin: 60,
    items: ["cardboard", "foil", "kitchen-items"], art: "robot",
    description: "Cardboard box, foil panels, and a beep. Built from the recycling pile.",
    materials: [{ id: "box", label: "Large cardboard box" }, { id: "foil", label: "Aluminium foil" }, { id: "paint", label: "Silver or grey paint" }, { id: "lights", label: "Coloured paper or bottle caps for buttons" }],
    steps: ["Cut arm holes and a head hole in the box.", "Cover the box in foil or paint it silver.", "Glue on bottle caps and coloured paper as buttons.", "Make a smaller box or foil band for the head.", "Walk stiff, turn in steps, and beep."] },
  { id: "scientist", name: "Mad Scientist", vibe: "funny", budget: "free", difficulty: "medium", costUsd: 0, timeMin: 35,
    items: ["old-clothes", "kitchen-items"], art: "scientist",
    description: "Wild hair, white coat, and a flask that bubbles. Science has never looked this fun.",
    materials: [{ id: "coat", label: "Old white shirt as a lab coat" }, { id: "flask", label: "Jar or bottle from the kitchen" }, { id: "glasses", label: "Sunglasses or old glasses" }, { id: "gel", label: "Hair gel for wild hair" }],
    steps: ["Wear the white shirt open over dark clothes.", "Mess your hair up with gel.", "Fill a jar with water and a drop of food colouring.", "Wear the glasses and carry the jar like it matters.", "Laugh like you just had a brilliant idea."] },
  { id: "spider", name: "Spider", vibe: "scary", budget: "under10", difficulty: "easy", costUsd: 6, timeMin: 30,
    items: ["black-clothes", "cardboard"], art: "spider",
    description: "Eight legs, all black, all yours. Simple, and it works on everyone.",
    materials: [{ id: "black", label: "Black clothes" }, { id: "cardboard", label: "Black cardboard or old black cloth for legs" }, { id: "tape", label: "Tape or string" }, { id: "paint", label: "Black face paint for extra eyes" }],
    steps: ["Cut four extra legs from black cardboard, bent in the middle.", "Tape the legs to the back of a black top.", "Wear all black.", "Paint two extra eyes on your forehead.", "Crawl low and slow for full effect."] },
  { id: "bat", name: "Bat", vibe: "spooky", budget: "free", difficulty: "easy", costUsd: 0, timeMin: 25,
    items: ["black-clothes", "cardboard"], art: "bat",
    description: "Black wings, pointy ears, and a flap. The night is yours.",
    materials: [{ id: "black", label: "Black clothes" }, { id: "cardboard", label: "Black cardboard for wings and ears" }, { id: "tape", label: "Tape or glue" }],
    steps: ["Cut two big wing shapes from black cardboard.", "Tape the wings to the back of a black top.", "Cut two small triangle ears and fix them to a hairband.", "Wear all black and paint your face pale if you like.", "Flap slowly, then hang upside down from a doorway."] },
  { id: "fairy", name: "Fairy", vibe: "cute", budget: "under25", difficulty: "medium", costUsd: 18, timeMin: 50,
    items: ["old-clothes", "cardboard", "face-paint"], art: "fairy",
    description: "Sparkly wings and a wand. A little magic, made from cardboard.",
    materials: [{ id: "dress", label: "Light coloured dress or clothes" }, { id: "cardboard", label: "Cardboard for wings" }, { id: "glitter", label: "Glitter or shiny paper" }, { id: "wand", label: "Stick and foil for the wand" }],
    steps: ["Cut two wing shapes from cardboard.", "Cover the wings in glitter or shiny paper.", "Fix the wings to the back of your dress with tape.", "Make a wand from a stick wrapped in foil.", "Add face paint stars on your cheeks."] },
  { id: "angel", name: "Angel", vibe: "cute", budget: "under10", difficulty: "easy", costUsd: 8, timeMin: 30,
    items: ["white-sheet", "cardboard"], art: "angel",
    description: "White robe, soft wings, golden halo. The calmest costume at the party.",
    materials: [{ id: "sheet", label: "White sheet or white clothes" }, { id: "cardboard", label: "Cardboard for wings and halo" }, { id: "gold", label: "Gold paper or foil for the halo" }],
    steps: ["Drape the white sheet as a robe and belt it at the waist.", "Cut two wing shapes from cardboard and paint them white.", "Fix the wings to your back with tape.", "Make a halo ring from cardboard covered in gold foil.", "Wear the halo on a thin band above your head."] },
  { id: "devil", name: "Devil", vibe: "scary", budget: "under10", difficulty: "easy", costUsd: 7, timeMin: 25,
    items: ["black-clothes", "cardboard", "face-paint"], art: "devil",
    description: "Red horns, red face, and a grin. Simple, and it always gets a laugh.",
    materials: [{ id: "black", label: "Black or red clothes" }, { id: "cardboard", label: "Cardboard for horns" }, { id: "paint", label: "Red face paint" }, { id: "band", label: "Hairband for the horns" }],
    steps: ["Cut two horn shapes from cardboard and paint them red.", "Fix the horns to a hairband.", "Wear black or red clothes.", "Paint your face red, or add red cheeks and brows.", "Carry a cardboard pitchfork if you have time."] },
  { id: "werewolf", name: "Werewolf", vibe: "scary", budget: "under25", difficulty: "hard", costUsd: 22, timeMin: 75,
    items: ["old-clothes", "face-paint"], art: "werewolf",
    description: "Torn clothes, fur, fangs, and a howl. The hardest build here, and the loudest.",
    materials: [{ id: "old", label: "Old clothes to rip" }, { id: "fur", label: "Old fur-like fabric or brown towels" }, { id: "paint", label: "Face paint, brown, black, and white" }, { id: "fangs", label: "White paper or card for fangs" }],
    steps: ["Rip the old clothes at the shoulders and knees.", "Glue fur fabric patches on the arms and chest.", "Paint your face brown with a dark nose and heavy brows.", "Cut small fangs from white card and fix them over your teeth.", "Practise the howl. Loud is correct."] },
  { id: "frankenstein", name: "Frankenstein's Monster", vibe: "spooky", budget: "under10", difficulty: "medium", costUsd: 9, timeMin: 45,
    items: ["old-clothes", "face-paint"], art: "frankenstein",
    description: "Green skin, flat head, bolts in the neck. Alive, and a little bit confused.",
    materials: [{ id: "old", label: "Old dark clothes" }, { id: "paint", label: "Green and black face paint" }, { id: "bolts", label: "Two bottle caps or foil balls for neck bolts" }, { id: "gel", label: "Hair gel to flatten hair" }],
    steps: ["Wear old dark clothes, a size too big if you have them.", "Paint your face and hands green.", "Add black stitches on the forehead and cheeks.", "Fix the foil bolts to the sides of your neck with tape.", "Walk stiff, arms out, and say very little."] },
  { id: "tourist", name: "Lost Tourist", vibe: "funny", budget: "free", difficulty: "easy", costUsd: 0, timeMin: 15,
    items: ["old-clothes", "sunglasses", "kitchen-items"], art: "tourist",
    description: "Hawaiian shirt, camera, and a map held upside down. Zero effort, full laugh.",
    materials: [{ id: "shirt", label: "Bright or patterned old shirt" }, { id: "shorts", label: "Shorts and socks pulled high" }, { id: "glasses", label: "Sunglasses" }, { id: "map", label: "Paper map, or print one" }],
    steps: ["Wear the brightest shirt you own with shorts.", "Pull your socks up high.", "Put on the sunglasses and a hat if you have one.", "Hang a camera or phone on a strap around your neck.", "Hold the map upside down and look confused."] },
  { id: "mime", name: "Mime", vibe: "funny", budget: "free", difficulty: "easy", costUsd: 0, timeMin: 20,
    items: ["black-clothes", "face-paint"], art: "mime",
    description: "Striped shirt, white face, and an invisible box. Silent, and very funny.",
    materials: [{ id: "striped", label: "Striped shirt or black and white clothes" }, { id: "paint", label: "White and black face paint" }, { id: "gloves", label: "White gloves, or white socks on hands" }],
    steps: ["Wear the striped shirt with black trousers.", "Paint your face white.", "Draw black brows and a black tear or lips.", "Put on white gloves.", "Trap yourself in the invisible box and wave at the wall."] },
  { id: "ninja", name: "Ninja", vibe: "classic", budget: "under10", difficulty: "easy", costUsd: 5, timeMin: 25,
    items: ["black-clothes", "old-clothes"], art: "ninja",
    description: "All black, only the eyes show. Silent, quick, and always cool.",
    materials: [{ id: "black", label: "Black clothes" }, { id: "cloth", label: "Black cloth scrap for the mask" }, { id: "belt", label: "Belt or rope sash" }],
    steps: ["Wear all black.", "Wrap the black cloth around your head, leaving only the eyes out.", "Tie the belt as a sash around the waist.", "Add a cardboard sword on your back if you like.", "Move quiet, bow low, vanish."] },
  { id: "cowboy", name: "Cowboy", vibe: "classic", budget: "under25", difficulty: "medium", costUsd: 20, timeMin: 40,
    items: ["old-clothes", "cardboard"], art: "cowboy",
    description: "Hat, boots, and a bandana. Ride into the party like you own the place.",
    materials: [{ id: "plaid", label: "Plaid shirt and jeans" }, { id: "cardboard", label: "Cardboard for the hat" }, { id: "bandana", label: "Bandana or red cloth scrap" }, { id: "boots", label: "Boots if you have them" }],
    steps: ["Cut a wide cowboy hat from cardboard and shape the brim.", "Wear the plaid shirt, jeans, and boots.", "Tie the bandana around your neck.", "Add a belt with a big buckle if you have one.", "Tip your hat and say howdy."] },
  { id: "chef", name: "Chef", vibe: "funny", budget: "free", difficulty: "easy", costUsd: 0, timeMin: 20,
    items: ["old-clothes", "kitchen-items", "white-sheet"], art: "chef",
    description: "White hat, apron, and a spoon. Dinner is served, and so are you.",
    materials: [{ id: "white", label: "White shirt and old apron" }, { id: "sheet", label: "White paper or cloth for the chef hat" }, { id: "spoon", label: "Wooden spoon from the kitchen" }],
    steps: ["Wear a white shirt with the apron over it.", "Fold white paper into a tall chef hat and tape it.", "Wear the hat and grab the wooden spoon.", "Smear a little flour on your cheek.", "Shout orders at the other guests like a head chef."] },
  { id: "wizard", name: "Wizard", vibe: "classic", budget: "under25", difficulty: "medium", costUsd: 16, timeMin: 50,
    items: ["old-clothes", "cardboard", "kitchen-items"], art: "wizard",
    description: "Pointy hat, long robe, and a wand that definitely works. Magic included.",
    materials: [{ id: "robe", label: "Long dark robe or old dark sheet" }, { id: "cardboard", label: "Cardboard for the hat" }, { id: "wand", label: "Stick and foil for the wand" }, { id: "stars", label: "Gold paper stars for the robe" }],
    steps: ["Roll cardboard into a tall cone hat and glue on gold stars.", "Wear the long robe and belt it.", "Wrap the stick in foil to make the wand.", "Glue gold stars on the robe.", "Wave the wand and say the spell with total confidence."] },
  { id: "bee", name: "Bumblebee", vibe: "cute", budget: "under10", difficulty: "medium", costUsd: 8, timeMin: 35,
    items: ["old-clothes", "face-paint", "cardboard"], art: "bee",
    description: "Yellow and black stripes with tiny wings. Sweet, and a little bit buzzy.",
    materials: [{ id: "yellow", label: "Yellow top" }, { id: "tape", label: "Black tape for stripes" }, { id: "cardboard", label: "Cardboard for wings" }, { id: "band", label: "Hairband and pipe cleaners for antennae" }],
    steps: ["Wear a yellow top.", "Stick black tape stripes across the top.", "Cut two oval wings from cardboard and fix them to your back.", "Make antennae from a hairband and dark string.", "Buzz around the room and land on the snacks."] },
  { id: "superhero", name: "Superhero", vibe: "classic", budget: "under25", difficulty: "medium", costUsd: 18, timeMin: 45,
    items: ["old-clothes", "towel", "face-paint"], art: "superhero",
    description: "Cape, mask, and a symbol on the chest. Your city needs you tonight.",
    materials: [{ id: "clothes", label: "Plain coloured clothes" }, { id: "towel", label: "Towel or old sheet for the cape" }, { id: "mask", label: "Cardboard or cloth for the mask" }, { id: "symbol", label: "Paper and tape for the chest symbol" }],
    steps: ["Wear plain coloured clothes as the suit.", "Pin the towel at the shoulders as a cape.", "Cut a mask from cardboard and paint it.", "Cut a big letter from paper and tape it to your chest.", "Stand tall, hands on hips, cape in the wind."] }
];

var STORE_KEY = "costume-closet-planner";
var MAX_RESULTS = 12;

var haveGrid = document.getElementById("have-grid");
var vibeSelect = document.getElementById("vibe-select");
var budgetSelect = document.getElementById("budget-select");
var difficultySelect = document.getElementById("difficulty-select");
var resultsGrid = document.getElementById("results-grid");
var resultsNote = document.getElementById("results-note");
var generatorStatus = document.getElementById("generator-status");
var planner = document.getElementById("planner");

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function haveAtHome() {
  var out = [];
  HOME_ITEMS.forEach(function (item) {
    var box = document.getElementById("have-" + item.id);
    if (box && box.checked) out.push(item.id);
  });
  return out;
}

function renderHaveGrid() {
  haveGrid.innerHTML = HOME_ITEMS.map(function (item) {
    return '<label class="have-item"><input type="checkbox" id="have-' + item.id +
      '" value="' + item.id + '"> ' + escapeHtml(item.label) + "</label>";
  }).join("");
}

function budgetLabel(costume) {
  if (costume.costUsd === 0) return "Free";
  return "About $" + costume.costUsd;
}

function matchCostumes(vibe, budget, difficulty, owned) {
  var cap = BUDGET_CAPS[budget] === undefined ? 999 : BUDGET_CAPS[budget];
  var scored = COSTUMES.map(function (costume) {
    var score = 0;
    var reasons = [];
    if (vibe !== "any" && costume.vibe === vibe) {
      score += 3;
      reasons.push("Matches your " + vibe + " vibe");
    }
    if (costume.costUsd <= cap) {
      score += 2;
      if (budget !== "any") {
        if (costume.costUsd === 0) reasons.push("Costs $0, fits your budget");
        else reasons.push("Under your $" + cap + " cap");
      }
    }
    if (difficulty !== "any" && costume.difficulty === difficulty) {
      score += 2;
      reasons.push(costume.difficulty.charAt(0).toUpperCase() + costume.difficulty.slice(1) + " build, as picked");
    }
    var ownedCount = costume.items.filter(function (item) { return owned.indexOf(item) !== -1; }).length;
    score += ownedCount;
    if (ownedCount === costume.items.length && ownedCount > 0) {
      reasons.push("You already have everything for this one");
    } else if (ownedCount > 0) {
      reasons.push("You already have " + ownedCount + " of " + costume.items.length + " items at home");
    }
    if (costume.costUsd === 0) reasons.push("Free, made from stuff at home");
    return { costume: costume, score: score, reasons: reasons };
  });
  scored.sort(function (a, b) {
    if (b.score !== a.score) return b.score - a.score;
    if (a.costume.costUsd !== b.costume.costUsd) return a.costume.costUsd - b.costume.costUsd;
    return a.costume.name < b.costume.name ? -1 : 1;
  });
  return scored;
}

function renderResults(scored) {
  var shown = scored.slice(0, MAX_RESULTS);
  resultsGrid.innerHTML = shown.map(function (entry) {
    var c = entry.costume;
    var reasonHtml = entry.reasons.map(function (r) {
      return "<li>" + escapeHtml(r) + "</li>";
    }).join("");
    return '<article class="result-card" data-costume-id="' + c.id + '">' +
      '<div class="result-art">' + (ART[c.art] || ART.ghost) + "</div>" +
      "<h3>" + escapeHtml(c.name) + "</h3>" +
      '<p class="result-desc">' + escapeHtml(c.description) + "</p>" +
      '<p class="result-tags"><span>' + escapeHtml(c.vibe) + "</span><span>" +
      budgetLabel(c) + "</span><span>" + escapeHtml(c.difficulty) + "</span><span>" +
      c.timeMin + " min</span></p>" +
      '<ul class="result-reasons">' + reasonHtml + "</ul>" +
      '<button type="button" class="btn btn-primary plan-btn" data-costume-id="' + c.id + '">See my DIY plan</button>' +
      "</article>";
  }).join("");
  if (scored.length > MAX_RESULTS) {
    resultsNote.hidden = false;
    resultsNote.textContent = "Showing the top " + MAX_RESULTS + " of " + scored.length + " matches. Narrow your picks to see fewer.";
  } else {
    resultsNote.hidden = true;
  }
  generatorStatus.textContent = "Found " + scored.length + " matching costumes. Best matches first.";
}

function loadPlanner() {
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    var parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.costumeId || !Array.isArray(parsed.checked)) {
      return null;
    }
    return parsed;
  } catch (e) {
    return null;
  }
}

function savePlanner(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (e) {
    /* Storage full or blocked: the planner still works in memory. */
  }
}

function clearPlanner() {
  try {
    localStorage.removeItem(STORE_KEY);
  } catch (e) {
    /* Ignore. */
  }
}

function findCostume(id) {
  for (var i = 0; i < COSTUMES.length; i++) {
    if (COSTUMES[i].id === id) return COSTUMES[i];
  }
  return null;
}

function openPlanner(costumeId) {
  var costume = findCostume(costumeId);
  if (!costume) return;
  var saved = loadPlanner();
  var checked = (saved && saved.costumeId === costumeId && Array.isArray(saved.checked)) ? saved.checked : [];
  var materialsHtml = costume.materials.map(function (m) {
    var isChecked = checked.indexOf(m.id) !== -1;
    return '<li><label><input type="checkbox" class="material-check" data-material-id="' + m.id +
      '"' + (isChecked ? " checked" : "") + "> <span>" + escapeHtml(m.label) + "</span></label></li>";
  }).join("");
  document.getElementById("planner-sub").textContent = costume.description;
  document.getElementById("planner-head").innerHTML =
    '<div class="planner-art">' + (ART[costume.art] || ART.ghost) + "</div>" +
    "<div><h3>" + escapeHtml(costume.name) + "</h3>" +
    '<p class="result-tags"><span>' + escapeHtml(costume.vibe) + "</span><span>" +
    budgetLabel(costume) + "</span><span>" + escapeHtml(costume.difficulty) + "</span></p></div>";
  document.getElementById("planner-meta").innerHTML =
    "<p><strong>Estimated time:</strong> about " + costume.timeMin + " minutes</p>" +
    "<p><strong>Estimated cost:</strong> " + budgetLabel(costume) + "</p>";
  document.getElementById("materials-list").innerHTML = materialsHtml;
  document.getElementById("steps-list").innerHTML = costume.steps.map(function (s) {
    return "<li>" + escapeHtml(s) + "</li>";
  }).join("");
  document.getElementById("print-title").textContent = "Costume Closet checklist: " + costume.name;
  document.getElementById("print-meta").textContent = "About " + costume.timeMin + " minutes. " + budgetLabel(costume) + ". " + costume.difficulty + " build.";
  document.getElementById("print-materials").innerHTML = costume.materials.map(function (m) {
    return "<li>" + escapeHtml(m.label) + "</li>";
  }).join("");
  document.getElementById("print-steps").innerHTML = costume.steps.map(function (s) {
    return "<li>" + escapeHtml(s) + "</li>";
  }).join("");
  planner.hidden = false;
  planner.dataset.costumeId = costumeId;
  document.getElementById("planner-status").textContent = "";
  planner.scrollIntoView({ behavior: "smooth", block: "start" });
  persistPlannerFromDom();
}

function persistPlannerFromDom() {
  var costumeId = planner.dataset.costumeId;
  if (!costumeId) return;
  var checked = [];
  var boxes = document.querySelectorAll(".material-check");
  boxes.forEach(function (box) {
    if (box.checked) checked.push(box.getAttribute("data-material-id"));
  });
  savePlanner({ costumeId: costumeId, checked: checked });
}

document.getElementById("generator-form").addEventListener("submit", function (event) {
  event.preventDefault();
  var scored = matchCostumes(vibeSelect.value, budgetSelect.value, difficultySelect.value, haveAtHome());
  renderResults(scored);
});

document.getElementById("clear-filters").addEventListener("click", function () {
  vibeSelect.value = "any";
  budgetSelect.value = "any";
  difficultySelect.value = "any";
  HOME_ITEMS.forEach(function (item) {
    var box = document.getElementById("have-" + item.id);
    if (box) box.checked = false;
  });
  resultsGrid.innerHTML = "";
  resultsNote.hidden = true;
  generatorStatus.textContent = "";
});

resultsGrid.addEventListener("click", function (event) {
  var btn = event.target.closest(".plan-btn");
  if (btn) openPlanner(btn.getAttribute("data-costume-id"));
});

document.getElementById("materials-list").addEventListener("change", function (event) {
  if (event.target.classList.contains("material-check")) {
    persistPlannerFromDom();
    var total = document.querySelectorAll(".material-check").length;
    var done = document.querySelectorAll(".material-check:checked").length;
    document.getElementById("planner-status").textContent = done + " of " + total + " materials ready.";
  }
});

document.getElementById("print-btn").addEventListener("click", function () {
  window.print();
});

document.getElementById("planner-clear").addEventListener("click", function () {
  clearPlanner();
  planner.hidden = true;
  planner.dataset.costumeId = "";
  document.getElementById("planner-status").textContent = "";
});

renderHaveGrid();

/* Restore a saved planner on load. */
(function restore() {
  var saved = loadPlanner();
  if (saved && saved.costumeId && findCostume(saved.costumeId)) {
    openPlanner(saved.costumeId);
  }
})();

/* Show a first set of ideas right away, so the page is never empty. */
(function initial() {
  var scored = matchCostumes("any", "any", "any", []);
  renderResults(scored);
  generatorStatus.textContent = "Showing our top picks. Pick a vibe and budget to narrow it down.";
})();
