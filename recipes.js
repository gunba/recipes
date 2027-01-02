// The recipes on the site. README.md describes the fields.
// Photo names refer to img/NAME.webp and img/NAME-s.webp. A list of names is drawn in layers, from the bottom up.

/* ---------- The electric pot and pan ---------- */

// The marks on their dials, in degrees from off. A setting with a slash is halfway between two marks, and isn't printed on the dial.
const COOKERS = {
  pot: { name: "Pot", model: "Sunbeam DF4500A", marks: { 1: 110, 2: 132, 3: 154, 4: 176, 5: 198, 6: 220, 7: 242, 8: 264, 9: 286, 10: 308 } },
  pan: { name: "Pan", model: "Sunbeam SKM4000DF", marks: { 0: 0, MIN: 105, MED: 215, "MED/MAX": 262, MAX: 310 } },
};
// The heat of a frame or a cue: which cooker, and the setting on its dial. 0 is off at the wall.
const BOIL = ["pot", 6], PASTA = ["pot", 4], SIMMER = ["pot", 3], POT_OFF = ["pot", 0];
const SEAR = ["pan", "MAX"], FRY = ["pan", "MED/MAX"], LOW = ["pan", "MED"], WARM = ["pan", "MIN"], PAN_OFF = ["pan", 0]; // LOW is for honey and cream, which burn on more, and WARM for a pan that waits for eggs

/* ---------- Steps that recipes share ---------- */

const GARLIC = "<b>Garlic:</b> pull 2 pieces off the bulb. Press each one under a mug until it cracks, then peel it.";
const CHOPPED_GARLIC = "<b>Garlic:</b> pull 1 big piece off the bulb, or 2 small ones. Press it under a mug until it cracks, and peel it. Cut it into tiny bits.";
const SPROUTS = ["Garlic with green sprouts", "That's normal, and it's safe to eat. Pull the green part out, because it can taste bitter. Only throw away garlic that's soft, brown or mouldy."];
const KEEP_DRY = "Don't wash them, because wet mushrooms don't brown.";
// Mushrooms come whole or sliced. This step asks which, because nothing before it depends on that.
const SLICED = { id: "sliced", options: [["Whole mushrooms", "Tap if yours are sliced"], ["Sliced already", "Tap if yours are whole"]], says: i => i ? "mushrooms that are sliced already" : "whole mushrooms", usual: 1 };
const mushroomPrep = c => c.sliced ? {
  id: "slice", photo: "bowl-mushrooms-raw", do: "Mushrooms in a bowl", choices: ["sliced"], takes: 1,
  how: [
    "Put 150 g of them in a bowl. That's three quarters of a 200 g packet. Using all of it is fine, but it needs about a minute longer in the pan.",
    "Pick out any dirt, or wipe it off with paper towel. " + KEEP_DRY,
    "Brown edges are fine. Throw away any slimy ones.",
  ],
} : {
  id: "slice", photo: "board-mushrooms", do: "Slice the mushrooms", size: [.7, "Slice"], choices: ["sliced"], takes: 4,
  how: [
    "Take about 8 (150 g). Wipe off any dirt with paper towel. " + KEEP_DRY,
    "Trim a thin slice off the end of each stalk. Keep the rest on, because it's good to eat.",
    "Lay the mushroom on its side and slice all of it, as thick as a pencil. Keep the fingertips of your other hand tucked in.",
    "Put them in a bowl, so that the board is free.",
  ],
};
const WASH = "Wash your hands with soap, because raw meat carries germs.";
const LID = "Pour in a quarter of a mug of water, and put the lid on straight away. It spits, so stand back.";
const LID_OFF = "Lift the lid away from you, because the steam is hot. Stir until the water is gone.";
const TURN_DOWN = "turn the dial down to halfway between MED and MAX";
const POUR_IN = "Hold the plate low over the pan. Push the pieces in with the spoon, away from you, and spread them out flat.";
const PAN_IS_OFF = "Turn it off at the wall.", TASTE = "If it's bland, add a pinch of salt. Then turn the pan off at the wall.";
const LAST_BIT = "Check that the pan is off at the wall, and eat.";
// Time in the microwave, as presses of the button that most of them have
const press = minutes => `${String(minutes).replace(".5", "½")} minute${minutes === 1 ? "" : "s"} (press +30s ${minutes === 1 ? "twice" : minutes * 2 + " times"})`;

const NO_POWER = cooker => ["Nothing is happening", `Check that it's on at the wall, and that the plug with the dial is pushed all the way into the ${cooker}.`];
const SMOKING = ["Smoking a lot", "It's too hot. Turn the dial down to MED until it stops. Leave the pan where it is, because it's too hot to move."];
const BLACK_BUTTER = ["Butter going black", "Turn the dial down to MED and add a fresh piece of butter, which cools it down."];
const WET_MUSHROOMS = ["Mushrooms wet and grey", "They're letting out their water. Keep going until it has boiled away. Then they turn brown."];
const LUMPY = ["Sauce lumpy or oily", "Add a splash of water and stir hard. It comes together again."];
const THIN = ["Sauce too thin", "Let it bubble for another minute or two. It gets thicker as the water leaves."];
const FIRE = ["Flames in the pan", "Turn it off at the wall and put the pan's lid on. Never use water, and don't move the pan. If it keeps burning, leave, close the door and call 000."];

// Joins words the way that people do: "a", "a and b", "a, b and c"
const join = (words, and = " and ") => words.length < 2 ? words.join("") : words.slice(0, -1).join(", ") + and + words.at(-1);
const capital = text => text[0].toUpperCase() + text.slice(1);

const boil = photo => ({
  id: "boil", photo, do: "Boil the water", heat: BOIL, takes: 8, spot: "Boil the water",
  how: [
    "Put the pot on the bench, plug it in and turn it on at the wall. Turn its dial until the 6 is next to the light.",
    "Rest the lid on top. It's fine if the basket's handle stops it from closing.",
    "Now there's nothing to do for about 8 minutes. Stay in the kitchen, and start checking after 5.",
    "It's boiling when big bubbles keep bursting all over the top, like this. Tilt the lid away from you when you look, because the steam is hot.",
  ],
  wrong: [["Only tiny bubbles", "It isn't boiling yet. Put the lid back on and give it a few more minutes."], NO_POWER("pot")],
});
const simmer = (photo, minutes) => ({
  id: "simmer", photo, do: "Turn it down to this", heat: SIMMER, takes: 1, spot: `Turn it down for ${minutes} minutes`,
  how: [
    "Take the lid off. Turn the dial down to 3, so that the bubbles get small and gentle.",
    `Let the potatoes cook like this for ${minutes} minutes. This page counts the time, and rings when they're ready.`,
  ],
  onArrive: { id: "potatoes", minutes, photo, rings: true },
  wrong: [["Still boiling hard", "Turn the dial down to 2. It takes a minute to calm down."], ["No bubbles", "It's normal for them to stop and start. If they stay away for a minute, turn the dial up to 4."],
    ["Foam climbing up", "Stir it, and turn the dial down to 2."]],
});
const soft = (photo, cooking) => ({
  id: "soft", photo, do: "Are they soft?", prompt: "Tap if they're soft", uses: "potatoes", takes: 3, spot: "Take the potatoes out",
  how: [
    "Lift the basket out slowly by its handle, and hook it on the rim of the pot. The water runs out by itself.",
    "Push a small knife into the biggest potato. If it slides in easily, they're cooked.",
    "If it doesn't, lower the basket back in for 3 more minutes.",
  ],
  notYet: { name: "Still hard", id: "potatoes", minutes: 3, photo: cooking, rings: true },
});
const LIGHT_OFF = ["The light went off", "That's good. It goes off when the pan is hot enough, and comes back on to keep it hot."];
const heatPan = meanwhile => ({
  id: "heat", photo: "pan-clean", do: "Turn the pan on", heat: SEAR, prompt: "Tap when it's on", takes: 1,
  how: [
    "Turn on the kitchen fan, or open a window. A little smoke is normal.",
    "Put the empty pan on the bench, away from the wall. Plug it in, turn it on, and turn its dial until MAX is next to the light.",
    `Don't put any oil in yet. It takes about 6 minutes to get hot, and then it keeps itself hot. ${meanwhile}`,
  ],
  onLeave: { id: "pan", minutes: 6, photo: "pan-clean" },
  wrong: [LIGHT_OFF, NO_POWER("pan")],
});
const PAN_WAIT = { waits: "pan", photo: "pan-clean", do: "Nothing to do", more: "The pan is getting hot. Read every step now, and nothing at the pan will surprise you.", ahead: true, prompt: "It rings when it's hot" };
// What happens at the pan, in a few lines, before it starts
const overview = (id, photo, how) => ({ id, photo, do: "What happens at the pan", ahead: true, prompt: "Tap when you've read it", takes: 1, how });
const oil = (first, the) => ({
  id: "oil", photo: "pan-oil", do: "Oil in the pan", heat: SEAR, prompt: `Tap, then put ${the} in`, uses: "pan", takes: 1,
  how: [
    ...first,
    "Put 2 teaspoons of oil in the pan. Spread it with a wooden or plastic spoon, because metal scratches this pan.",
    "Wait about 30 seconds, until the oil runs like water and shimmers.",
  ],
  wrong: [SMOKING, NO_POWER("pan"), FIRE],
});

// Collects the cues for the time at the pan. The dial stays where it is until a cue turns it.
function timeline(heat, fill) {
  const cues = [];
  let at = 0;
  fill((seconds, cue) => { heat = cue.heat ?? heat; cues.push({ at, ...cue, heat }); at += seconds; });
  return { cues, seconds: at };
}

// Works out when each part of a dinner happens, from the minutes that its frames take and the timers that they wait for.
// A frame or a cue with a spot starts a new part. Frames after it belong to the same part, unless their own part names them.
function schedule(title, frames) {
  const parts = [], ends = {}, named = new Set(frames.flatMap(frame => frame.spot?.frames ?? []));
  let now = 0;
  for (const frame of frames) {
    if (frame.waits) now = Math.max(now, ends[frame.waits] ?? 0);
    if (frame.onArrive) ends[frame.onArrive.id] = now + frame.onArrive.minutes;
    if (frame.spot) parts.push({ id: frame.id, photo: frame.photo, frames: [], at: now, ...(typeof frame.spot === "string" ? { name: frame.spot } : frame.spot) });
    if (frame.how && frame.id && !named.has(frame.id)) parts.at(-1).frames.push(frame.id);
    for (const cue of frame.run?.cues ?? []) if (cue.spot) parts.push({ photo: cue.photo, heat: cue.heat, ...cue.spot, at: now + cue.at / 60 });
    now += frame.run ? frame.run.seconds / 60 : frame.takes ?? 0;
    if (frame.onLeave) ends[frame.onLeave.id] = now + frame.onLeave.minutes;
  }
  const clock = [], apart = Math.max(5, Math.ceil(now / 12)); // minutes between two photos on the clock, so that they don't cover each other
  for (const part of parts) {
    const last = clock.at(-1), at = Math.max(Math.round(part.at), last && part !== parts.at(-1) ? last.at + apart : 0);
    if (last?.frames && part.frames && at - part.at > 4 && part !== parts.at(-1)) { // no room, so it joins the part before
      last.frames = frames.map(frame => frame.id).filter(id => id && [...last.frames, ...part.frames].includes(id));
      last.name += ", " + part.name[0].toLowerCase() + part.name.slice(1);
    } else clock.push({ ...part, at });
  }
  return { title, minutes: Math.ceil(now), clock, frames };
}

const plate = (...layers) => ["plate", ...layers.flat().filter(Boolean)];

// The last picture, which has no time on the clock. keep is what to do with the food that's left.
const afterDinner = (keep, pot) => ({
  id: "after", photo: "pan-clean", do: "After dinner", prompt: "Tap to finish",
  how: [
    keep,
    pot ? "Let the pot and the pan cool down before you wash them, because cold water can damage them. Then pour the water out of the pot." : "Let the pan cool down before you wash it, because cold water can damage it.",
    pot ? "Pull out the plugs with the dials. They can't get wet." : "Pull out the plug with the dial. It can't get wet.",
    `Wash the ${pot ? "rest" : "pan"} with warm soapy water and a soft sponge. Dry the hole${pot ? "s where the dials go" : " where the dial goes"} in.`,
  ].filter(Boolean),
});
// Heating up what was kept: one plate, in a microwave of 800 W
const leftovers = (photo, how) => ({ id: "later", photo, name: "Heat the leftovers", how });
// Cooked pasta and rice keep for 2 days, and other food for 3
const keepFor = days => `Put any leftovers in the fridge within 2 hours. They keep for ${days} days. To heat them, open this page again and tap <b>Heat the leftovers</b>.`;
const COVER_IT = "Cover it with a microwave cover or some paper towel.", MORE_HEAT = "If it isn't, give it another 30 seconds.";
const RICE_WITH_IT = "For rice with it, put half a packet in a bowl with a spoonful of water. Cover it, and give it 1 minute.";

/* ---------- What goes with the meat ---------- */

// Every dinner is put together from these parts. word is the part's name in the title, photo the picture to choose it by, and on its layer on the plate.
// item goes on the shopping list, amount on the page in words, and food is its grams of protein, grams of fibre and Calories.
// from says whose recipe the amounts and the method come from: the name, the address and what it was used for.
// Greens with water need a splash of it in the pan. wave is their minutes in the microwave, and steps are for the ones that can fry instead.
// frozen is the minutes for greens that come straight from the freezer, and bowl is the photo of them.

const COVERED = " Put it in a bowl with 2 tablespoons of water, and a plate on top.";
const GREENS = {
  asparagus: {
    name: "Asparagus", word: "asparagus", it: "it", photo: "buy-asparagus", on: "on-asparagus", board: "b-asparagus",
    from: ["NYT Cooking", "https://cooking.nytimes.com/recipes/1022075-pan-seared-asparagus-with-crispy-garlic", "for the asparagus in the pan"],
    prep: "<b>Asparagus:</b> rinse it and dry it. Bend one stalk until it snaps, and throw away the tough end. Cut the rest at the same place.",
    wave: c => [2, 3][c.stalks],
    steps: ["Roll it around every minute, for about 4 minutes. Thick stalks take 6."],
    item: { id: "asparagus", group: "fresh", name: "Asparagus", buy: "1 bunch", photo: "buy-asparagus" }, amount: "1 bunch of asparagus", food: [4, 4, 35],
  },
  beans: {
    name: "Green beans", word: "green beans", it: "them", photo: "buy-beans", on: "on-beans", board: "b-beans",
    from: ["The Kitchn", "https://www.thekitchn.com/garlic-green-beans-recipe-23396139", "for the green beans in the pan"],
    prep: "<b>Green beans:</b> rinse 2 big handfuls (150 g). Cut or snap off the end that has the stalk.",
    wave: () => 4,
    water: true, steps: ["Stir them around for about 3 minutes.", "Pour in a quarter of a mug of water, and put the lid on for 2 minutes. The steam softens them.", "Take the lid off and stir until the water is gone."],
    item: { id: "beans", group: "fresh", name: "Green beans", buy: "2 big handfuls (150 g)", photo: "buy-beans" }, amount: "150 g of green beans", food: [3, 4, 40],
  },
  broccoli: {
    name: "Broccoli", word: "broccoli", it: "it", photo: "buy-broccoli", on: "on-broccoli", board: "b-broccoli",
    from: ["America's Test Kitchen", "https://www.americastestkitchen.com/recipes/2852-pan-roasted-broccoli", "for the broccoli in the pan"],
    prep: "<b>Broccoli:</b> rinse half a head. Cut it into small trees, about 4 cm wide. Slice the thick stalk too.",
    wave: () => 3,
    water: true, steps: ["Leave it alone for 2 minutes, flat sides down, so that it browns.", "Pour in a quarter of a mug of water, and put the lid on for 3 minutes. The steam softens it.", "Take the lid off and stir until the water is gone."],
    item: { id: "broccoli", group: "fresh", name: "Broccoli", buy: "1 head. You need half", photo: "buy-broccoli" }, amount: "half a head of broccoli (175 g)", food: [6, 6, 50],
  },
  edamame: {
    name: "Edamame", word: "edamame", it: "them", photo: "buy-edamame", on: "on-edamame", bowl: "bowl-edamame",
    from: ["Love Food Not Cooking", "https://lovefoodnotcooking.com/recipes/microwave-steamed-edamame", "for the edamame in the microwave"],
    prep: "<b>Edamame:</b> take 2 big handfuls (150 g) out of the bag, still frozen and in their pods.",
    wave: () => 4, frozen: 4.5,
    item: { id: "edamame", group: "keeps", name: "Edamame", buy: "1 bag of frozen ones, in their pods. It's enough for 3 dinners", photo: "buy-edamame", or: "They're in the freezer. The ones in cans and the crunchy snacks are something else." },
    amount: "2 big handfuls of frozen edamame in their pods (150 g)", food: [11, 5, 115],
  },
  salad: {
    name: "Salad leaves", word: "salad", it: "them", photo: "buy-salad", on: "on-salad", board: "b-salad",
    prep: "<b>Salad leaves:</b> take 2 big handfuls, and pinch off the stalks. Rinse them and shake them dry, unless the packet says that they're washed.",
    item: { id: "salad", group: "fresh", name: "Salad leaves", buy: "1 small bag", photo: "buy-salad" }, amount: "2 big handfuls of salad leaves (50 g)", food: [1, 1, 10],
  },
  none: { name: "No greens", food: [0, 0, 0] },
};

// The pot's part of a dinner is in two halves, with the chopping in between: start puts it on, and finish takes the food out.
const potFrames = ({ boiling, cooking, minutes, soft: done, bowl, mash }) => ({
  start: [boil(boiling), simmer(cooking, minutes)],
  finish: [
    { waits: "potatoes", photo: cooking, do: "Nothing to do", more: "The potatoes are cooking.", video: true, prompt: "It rings when they're ready" },
    soft(done, cooking),
    {
      id: "bowl", photo: bowl, do: "Into a bowl", heat: POT_OFF, prompt: "Tap when they're in the bowl", takes: 2,
      how: [
        "Turn the pot off at the wall. Leave it where it is until the water is cold.",
        ...(mash ? ["Spoon some of the hot water into a mug until it's half full. It's for the mash.", "Tip the potatoes out of the basket into a big bowl. Let them steam for a minute, so that they dry out."]
          : ["Tip the potatoes out of the basket into a big bowl.", "Put a plate on top of the bowl. They stay warm while you use the pan."]),
      ],
    },
  ],
});
const BASKET = "Pull the handle of the wire basket out until it clicks. Put the basket in the empty pot, and the potatoes in the basket.";
const COVER = "Add cold tap water until the potatoes are just covered.";
const SALT_WATER = "Add 2 teaspoons of salt. It sounds like a lot, but most of it stays in the water.";
const potStart = (photos, wash) => ({ id: "pot", photo: photos + "-1", do: "Potatoes in the pot", takes: 5, spot: "Potatoes in the pot", how: [wash, BASKET, COVER + " " + SALT_WATER] });
const small = potFrames({ boiling: "basket-small-boil", cooking: "basket-small-2", minutes: 16, soft: "basket-small-soft", bowl: "bowl-small" });
const chunks = potFrames({ boiling: "basket-white-boil", cooking: "basket-white-2", minutes: 15, soft: "basket-white-drain", bowl: "bowl-white" });
const mashed = potFrames({ boiling: "basket-white-boil", cooking: "basket-white-2", minutes: 15, soft: "basket-white-drain", bowl: "bowl-white", mash: true });

const DIP = "Press the back of the spoon into it to make a dip. The sauce goes in there at the end.";
const CRACK = ["If the potatoes have gone cold, microwave them for a minute.", "Put them on the plate. Press each one with a fork until it cracks open, so that it soaks up the sauce."];
// Pasta for one dinner, or for two of them, with the second half for the fridge
const pastaFor = dinners => ({
  name: "Pasta", word: "pasta", photo: "buy-pasta", on: "on-pasta", pot: true,
  from: ["BBC Good Food", "https://www.bbcgoodfood.com/howto/guide/how-cook-pasta", "for the pasta"],
  start: [{
    id: "water", photo: "basket-water", do: "Water on for the pasta", heat: BOIL, prompt: "Tap when it's on", takes: 2, spot: "Water on for the pasta",
    how: [
      "Pull the handle of the wire basket out until it clicks, and put the empty basket in the pot.",
      "Add 8 mugs of cold water (2 litres) and 1 tablespoon of salt. Most of the salt stays in the water.",
      "Put the pot on the bench, plug it in, and turn it on at the wall. Turn its dial until the 6 is next to the light. Rest the lid on top.",
      "It boils in about 10 minutes. This page counts them.",
    ],
    onLeave: { id: "water", minutes: 10, photo: "basket-water", rings: true }, wrong: [NO_POWER("pot")],
  }],
  finish: [
    { waits: "water", photo: "basket-water", do: "Nothing to do", more: "The water is getting hot.", prompt: "It rings when it should be boiling" },
    {
      id: "pasta", photo: "basket-pasta-1", do: "Pasta in", heat: PASTA, prompt: "Tap when it's in", uses: "water", takes: 1, spot: "Cook the pasta",
      how: [
        "Big bubbles should be bursting all over the top. If they aren't, wait a few more minutes.",
        `Take the lid off, away from you. Tip in ${dinners === 1 ? "1 heaped mug of dry pasta (100 g)" : "2 heaped mugs of dry pasta (200 g)"}, and stir it so that it doesn't stick together.`,
        "Turn the dial down to 4 and leave the lid off. It takes about 10 minutes. The packet says how long.",
      ],
      onLeave: { id: "pasta", minutes: 10, photo: "basket-pasta-1", rings: true },
      wrong: [["Foam climbing up", "Stir it, and turn the dial down to 3."], ["Hardly any bubbles", "Turn the dial up to 5."]],
    },
    { waits: "pasta", photo: "basket-pasta-1", do: "Nothing to do", more: "The pasta is cooking. Stir it once or twice.", video: true, prompt: "It rings when it's ready" },
    {
      id: "drain", photo: "basket-pasta-2", do: "Is it soft?", prompt: "Tap if it's soft", uses: "pasta", heat: POT_OFF, takes: 2,
      how: [
        "Lift out one piece with a fork, let it cool, and bite it. It should be soft, with a tiny bit of firmness in the middle.",
        "Turn the pot off at the wall. Lift the basket out slowly by its handle, and hook it on the rim. The water runs out by itself.",
        "Tip the pasta into a big bowl. Stir in 1 teaspoon of oil so that it doesn't stick, and put a plate on top.",
      ],
      notYet: { name: "Still hard", id: "pasta", minutes: 2, photo: "basket-pasta-1", rings: true },
    },
  ],
  serve: ["If the pasta has gone cold, microwave it for a minute.", dinners === 1 ? "Put it on the plate, a bit to one side." : "Put half of it on the plate, a bit to one side. The other half is for tomorrow."],
  items: [{ id: "pasta", group: "keeps", name: "Short pasta", buy: "1 packet, such as spirals or penne", photo: "buy-pasta" }],
  amount: dinners === 1 ? "1 heaped mug of dry pasta (100 g)" : "2 heaped mugs of dry pasta (200 g)", food: [13, 3, 350],
});

// plain is what the second step of serve becomes in a dinner without a sauce
const PLAIN_POTATOES = "Put them on the plate, with a pinch of salt.", PLAIN_MASH = "Put a big spoonful on the plate.";
const POTATO_ITEM = { id: "potatoes", group: "fresh", name: "2 potatoes", buy: "Medium, any kind (300 g)", photo: "buy-potatoes" };
const SIDES = {
  mash: {
    name: "Mash", word: "mash", photo: "bowl-mash", on: "on-mash", butter: "the mash", pot: true,
    from: ["RecipeTin Eats", "https://www.recipetineats.com/mashed-potato/", "for the mash"],
    start: [
      { id: "cut", photo: "chop", do: "Cut up the potatoes", size: [3, "Chunk"], takes: 4, spot: "Potatoes in the pot", how: [
        "Wash 2 potatoes under the tap. Leave the skin on.",
        "Cut each one in half. Lay the flat side down, so that it can't roll.",
        "Cut the halves into chunks about 3 cm wide. Keep the fingertips of your other hand tucked in.",
      ] },
      { id: "water", photo: "basket-white-1", do: "Add cold water", takes: 2, how: [BASKET, COVER, SALT_WATER] },
      ...mashed.start,
    ],
    finish: mashed.finish,
    whileHeating: {
      id: "mash", photo: "bowl-mash", do: "Mash them", takes: 4,
      how: [
        "Add your first slice of butter. Press down with a masher or a big fork until there are no big lumps.",
        "Stir in the water that you saved, a splash at a time, until it looks like this. Hot milk is even better.",
        "Taste it. Add salt, a pinch at a time, until it tastes really good. Then put a plate on top to keep it warm.",
      ],
      wrong: [["Too thick", "Add another splash."], ["Too runny", "Microwave it for a minute, then stir."], ["Gluey", "Stop mashing and stir in a little extra butter."]],
    },
    serve: ["If the mash has gone cold, microwave it for a minute.", PLAIN_MASH + " " + DIP], plain: PLAIN_MASH,
    items: [POTATO_ITEM, { id: "masher", group: "home", name: "Masher or big fork" }], amount: "2 medium potatoes (300 g) and a slice of butter for the mash", food: [7, 7, 375],
  },
  small: {
    name: "Small potatoes", word: "small potatoes", photo: "buy-small-potatoes", on: "on-potatoes", pot: true,
    from: ["taste.com.au", "https://www.taste.com.au/healthy/articles/chat-potatoes-2/bxr6vu7m", "for the small potatoes"],
    start: [potStart("basket-small", "Wash about 7 small potatoes under the tap. Leave the skin on. Cut any that are bigger than a golf ball in half."), ...small.start],
    finish: small.finish, serve: CRACK, plain: PLAIN_POTATOES,
    items: [{ id: "small-potatoes", group: "fresh", name: "Small potatoes", buy: "About 7 (250 g)", photo: "buy-small-potatoes" }], amount: "about 7 small potatoes (250 g)", food: [6, 5, 160],
  },
  chunks: {
    name: "Normal potatoes", word: "potatoes", photo: "bowl-white", on: "on-chunks", pot: true,
    start: [potStart("basket-white", "Wash 2 potatoes, or 3 if they're small. Leave the skin on. Cut them in half, lay the flat side down, and cut chunks about 3 cm wide. Keep the fingertips of your other hand tucked in."), ...chunks.start],
    finish: chunks.finish, serve: CRACK, plain: PLAIN_POTATOES,
    items: [POTATO_ITEM], amount: "2 medium potatoes (300 g)", food: [7, 6, 190],
  },
  leftover: {
    name: "Leftover mash", word: "leftover mash", photo: "bowl-mash", on: "on-mash", wave: { do: "Mash in the microwave", more: `Give the covered bowl of mash ${press(2)}.` },
    prep: {
      id: "mash", photo: "bowl-mash", do: "Get the mash ready", prompt: "Tap when it's in the bowl", takes: 1,
      how: [
        "Take the mash out of the fridge. It keeps for 3 days if it went in there within 2 hours of cooking.",
        "Put it in a bowl that can go in the microwave. Add a splash of milk or water, and put a plate on top.",
        "Don't heat it yet. You do that near the end.",
      ],
      wrong: [["No microwave", "Heat the mash in the electric pot before you turn the pan on. Add a splash of milk, turn the dial to 2, and stir until it's steaming. Then put it in the bowl with the plate on top."]],
    },
    serve: ["Stir the mash. It should be steaming hot all the way through. If it isn't, give it another minute.", PLAIN_MASH + " " + DIP], plain: PLAIN_MASH,
    items: [{ id: "mash", group: "home", name: "Mash from last time" }], amount: "the mash left over from last time", food: [5, 5, 280],
  },
  rice: {
    name: "Rice", word: "rice", photo: "buy-rice", on: "on-rice", wave: { do: "Rice in the microwave", more: `Give the covered bowl of rice ${press(1)}.` },
    // Only half of the packet gets hot, because rice shouldn't be heated twice.
    prep: {
      id: "rice", photo: "bowl-rice", do: "Get the rice ready", prompt: "Tap when it's in the bowl", takes: 1,
      how: [
        "Squeeze the packet of rice to break up the lumps, then tear it open.",
        "Tip half of it into a bowl that can go in the microwave. Add 1 tablespoon of water, and lay some paper towel on top.",
        "Fold the packet shut and put it in the fridge. It's for tomorrow.",
        "Don't heat the rice yet. You do that near the end.",
      ],
    },
    serve: ["Take the paper towel off the bowl. Watch out for the steam. If the rice isn't steaming hot, give it another 30 seconds.", "Tip it onto the plate, and break up the lumps with a fork."],
    items: [{ id: "rice", group: "keeps", name: "Microwave rice", buy: "1 packet (250 g). Brown has more fibre", photo: "buy-rice" }], amount: "half a packet of microwave rice (125 g)", food: [5, 2, 205],
  },
  pasta: pastaFor(1),
  none: { name: "No side", food: [0, 0, 0] },
};

/* ---------- The meat ---------- */

// Minutes in the pan for a steak from the fridge that is turned every minute, by its thickness in cm: medium-rare,
// medium, well done. They are for a pan at about 200°C that is turned down to 160°C near the end.
const STEAK_MINUTES = { 1: [2, 2, 3], 1.5: [3, 4, 5], 2: [5, 6, 8], 2.5: [7, 8, 11], 3: [9, 11, 16], 3.5: [12, 15, 22], 4: [16, 20, 28] };
// Minutes before and after the flip, by thickness in cm: for salmon with the skin on, and without it
const SALMON_MINUTES = { 1.5: [[3, 1], [3, 1]], 2: [[4, 2], [4, 2]], 2.5: [[6, 2], [5, 3]], 3: [[7, 3], [6, 4]], 3.5: [[9, 3], [8, 4]], 4: [[11, 4], [9, 6]] };
// The same for boneless chicken thighs, which get the lid on after the flip
const CHICKEN_MINUTES = { 1.5: [4, 3], 2: [6, 5], 2.5: [7, 8], 3: [8, 10] };

const saltFor = c => c.sauce === "soy" ? "1 big pinch for the whole piece, because the soy sauce is salty too." : "1 big pinch for every 100 g. The weight is on the packet.";
const twoPieces = c => c.count === 1 ? [[50, 86, "The same for both"]] : [];

const MEATS = {
  steak: {
    title: "Steak", tool: "tongs", on: "on-steak", photo: "pan-4",
    from: [
      ["RecipeTin Eats", "https://www.recipetineats.com/how-to-cook-steak/", "for browning it, and spooning butter over it while it cooks"],
      ["Serious Eats", "https://www.seriouseats.com/steak-salting-tip-11981781", "for salting it 40 minutes ahead"],
      ["Serious Eats", "https://www.seriouseats.com/steak-flipping-cooking-technique-12020033", "for turning it often"],
      ["Mäkidal", "https://makidal.com.au/learn/how-to-cook-the-perfect-steak", "for the minutes by thickness"],
    ],
    words: c => c.count === 1 ? { it: "them", the: "the steaks", goes: "steaks go", is: "are" } : { it: "it", the: "the steak", goes: "steak goes", is: "is" },
    beside: "tongs, a wooden spoon, the pan's lid, and a clean plate for the cooked steak. Don't use the one that held it raw.",
    // The butter goes in for the last two minutes (the last one if the steak is thin), and the dial goes down a minute earlier, because the pan is
    // slow to cool. The photos follow the side that faces up: odd flips show the first side, which has the strip of fat at the bottom.
    cook(add, c) {
      const minutes = STEAK_MINUTES[c.thick][c.done], butter = minutes - (minutes > 4 ? 2 : 1), down = Math.min(8, Math.max(1, butter - 1));
      const both = c.count === 1, it = both ? "them" : "it", turn = both ? "Flip both" : "Flip", labels = twoPieces(c);
      if (c.fat === 0) add(60, { labels, photo: "pan-fat", do: both ? "Hold them on their fat" : "Hold it on its fat",
        more: both ? "Stand them side by side on their white edges and hold them together with the tongs. They should sizzle." : "Stand it up on its white edge and hold it there with the tongs. It should sizzle." });
      add(60, { labels, photo: "pan-0", do: `${c.fat === 0 ? `Lay ${it} flat.` : both ? "Steaks in." : "Steak in."} Leave ${it} alone`,
        more: `Use the tongs. Lay ${it} down away from you, so that the oil can't splash you.${both ? " Leave a gap between them." : ""} Don't touch ${it} until the beep.` });
      for (let flip = 1; flip < minutes; flip++) {
        const first = flip % 2 === 1, browning = flip === 1 ? "pan-1" : flip === 2 ? "pan-2" : first ? "pan-3" : "pan-2b", buttery = first ? "pan-5" : "pan-4";
        const lower = flip === down ? { heat: FRY } : {};
        if (flip === butter) add(60, { labels, flip: true, ...lower, photo: buttery, do: turn + ". Butter and garlic in",
          more: `${flip === down ? capital(TURN_DOWN) + ". " : ""}Add ${panButter(c)} and the garlic. As the butter melts, keep spooning it over ${both ? "both" : "the steak"}.` });
        else if (flip > butter) add(60, { labels, flip: true, photo: buttery, do: turn + ". Keep spooning", more: `Turn ${it} over, then keep spooning the melted butter over ${it}.` });
        else if (flip === down) add(60, { labels, flip: true, ...lower, photo: browning, do: turn + ". Dial down", more: `Turn ${it} over with the tongs. Then ${TURN_DOWN}.` });
        else add(60, { labels, flip: true, photo: browning, do: turn, more: `Turn ${it} over with the tongs.` });
      }
      add(50, { labels, photo: "rest", again: { photo: "pan-5", heat: FRY }, do: both ? "Steaks out" : "Steak out",
        more: `Put ${it} on the clean plate. Cut a small slit in the thickest part${both ? " of the bigger one" : ""}. It should be ${["deep pink", "light pink", "brown"][c.done]}. If it's too red, put ${it} back and press +1 min.` });
    },
    next(c, after) {
      const { it, goes } = this.words(c), minutes = STEAK_MINUTES[c.thick][c.done];
      return [
        `When the ${goes} in, this page runs by itself for ${minutes + (c.fat === 0 ? 1 : 0)} minutes. It beeps every minute and shows what to do.`,
        c.fat === 0 ? `Hold ${it} on the strip of white fat for the first minute. Then lay ${it} flat.` : `Lay ${it} flat, away from you.`,
        `At each beep, turn ${it} over with the tongs.`,
        `For the last ${minutes > 4 ? "2 minutes" : "minute"}, add a slice of butter and the garlic. Keep spooning the melted butter over ${it}.`,
        `Then ${it === "them" ? "they rest" : "it rests"} on the clean plate${after ? " while " + after : " for a few minutes, so that the juice stays in"}.`,
      ];
    },
    wrong: c => [["One end is thicker", "Take the steak out and cut it in two on the board. Put only the thick end back in, for another minute or two."],
      ["Grey, not brown", "Press the steak flat with the tongs. For the first few minutes, the dial should be on MAX."], ["Stuck to the pan", "Wait 20 seconds. It lets go when it has browned."],
      ...(c.count === 1 ? [["They don't both fit", "Cook one after the other. Pack them loosely, because a crowded pan goes cold."]] : [])],
    slices: c => ({
      id: "plate-steak", do: "Slice the steak", size: [1, "Slice"], takes: 1,
      how: [
        c.count === 1 ? "Move one steak to the chopping board. The other one goes in the fridge once it's cool. Keep any juice." : "Move the steak to the chopping board. If it left some juice on its plate, keep that.",
        "Look for the thin lines running through the meat. Cut across them, not along them, so that it's tender.",
        "Is the middle too red? Turn the pan back on and fry those slices for 30 seconds.",
        "Lay the slices on the plate, with the pink side up.",
      ],
    }),
    reheat: rest => rest.length ? [
      `Put the ${join(rest)} on a plate, with a splash of water. Leave the steak off. ${COVER_IT}`,
      `Microwave it on full power for ${press(2)}. It should be steaming hot. ${MORE_HEAT}`,
      "Slice the steak thinly and lay it on top. The hot food warms it up. Don't microwave the steak, because that makes it tough.",
    ] : ["Slice the steak thinly and eat it cold, in a sandwich or on a salad. Heating it makes it tough."],
    item: { id: "steak", group: "fresh", name: "Steak", buy: "200 to 300 g, or a pack of 2", photo: "buy-steak",
      or: "Porterhouse, sirloin, scotch fillet, rump and eye fillet all work, from 1 to 4 cm thick. This page works out the time." },
    tools: [{ id: "tongs", group: "home", name: "Tongs with plastic tips" }], amount: "a steak of 200 to 300 g", food: [57, 0, 435],
  },

  salmon: {
    title: "Salmon", tool: "wooden spoon", on: "on-salmon", photo: "pan-fish-3",
    from: [
      ["Serious Eats", "https://www.seriouseats.com/crispy-pan-seared-salmon-fillets-recipe", "for cooking it mostly on its skin"],
      ["BergHOFF", "https://www.berghoff.se/en/blogs/news/how-to-pan-fry-salmon", "for the minutes by thickness"],
    ],
    words: c => c.count === 1 ? { it: "them", the: "the salmon", goes: "salmon goes", is: "is" } : { it: "it", the: "the salmon", goes: "salmon goes", is: "is" },
    beside: "a plastic egg flip, a wooden spoon, the pan's lid and your dinner plate.",
    cook(add, c) {
      const [before, after] = SALMON_MINUTES[c.thick][c.skin], both = c.count === 1, it = both ? "them" : "it", crisp = c.skin === 0;
      const labels = twoPieces(c), quiet = before * 60 - 100, wash = "Wash your hands with soap, because you touched raw fish.";
      add(40, { labels, photo: "pan-fish-1", do: `${crisp ? "Skin side down." : "Salmon in."} Press ${it}`,
        more: `Lay ${it} down away from you, so that the oil can't splash you. Press ${it} flat with the egg flip for 10 seconds.` });
      if (quiet < 120) add(quiet, { labels, photo: "pan-fish-1", heat: FRY, do: "Dial down. Wash your hands", more: `${capital(TURN_DOWN)}. ${wash} Don't move the salmon.` });
      else {
        add(quiet / 2, { labels, photo: "pan-fish-1", heat: FRY, do: `Dial down. Leave ${it} alone`,
          more: `${capital(TURN_DOWN)}. Don't move ${it}. ${crisp ? "The skin is going crisp." : "The bottom is browning."}` });
        add(quiet / 2, { labels, photo: "pan-fish-2", do: `Leave ${it}. Wash your hands`, more: `${wash} The sides turn pale from the bottom up. That's how you can see it cooking.` });
      }
      add(60, { labels, photo: "pan-fish-side", do: "Look at the side", more: "The pale part should be well over halfway up, like this. If it isn't there yet, press +1 min." });
      add(after * 60, { labels, flip: true, photo: "pan-fish-3", do: both ? "Flip both" : "Flip it",
        more: `Slide the egg flip underneath and turn ${it} over gently. If ${both ? "they stick" : "it sticks"}, wait 30 seconds and try again.` });
      add(50, { photo: "plate-fish-done", again: { photo: "pan-fish-3", heat: FRY }, do: "Salmon out. Is it done?",
        more: `Put it on your dinner plate${crisp ? ", skin up" : ""}. Twist a fork in the thickest part. It should come apart and be pale all through. If not, put it back and press +1 min.` });
    },
    next(c, after) {
      const [before, turned] = SALMON_MINUTES[c.thick][c.skin], crisp = c.skin === 0;
      return [
        "When the salmon goes in, this page runs by itself. It beeps when there's something to do.",
        `It cooks on ${crisp ? "its skin" : "one side"} for about ${before} minutes. Don't move it${crisp ? ", so that the skin goes crisp" : ""}.`,
        "Watch its side. The pale colour climbs up from the bottom. When it's well over halfway up, it's time to flip.",
        `It gets ${turned === 1 ? "1 minute" : turned + " minutes"} on the other side. Then it waits on your plate while ${after}.`,
      ];
    },
    dry: c => {
      const it = c.count === 1 ? "them" : "it";
      return {
        id: "dry", photo: "salmon-raw", do: "Dry the salmon", choices: ["thick"], prompt: "Tap when it's dry and salted", takes: 3,
        how: [
          `Take ${it} out of the packet and put ${it} on a plate.`,
          `Press ${it} dry with paper towel${c.skin === 0 ? ", the skin most of all. Dry skin goes crisp, and wet skin" : " on every side. Wet fish"} sticks to the pan.`,
          `Sprinkle salt over both sides: ${saltFor(c)} Then wash your hands with soap.`,
        ],
      };
    },
    wet: c => `If the salmon looks wet again, press ${c.count === 1 ? "them" : "it"} dry with paper towel. Then wash your hands.`,
    wrong: () => [["Stuck to the pan", "Wait 30 seconds. It lets go by itself when it's ready."], ["White bits on the fish", "That's protein from the fish. It's fine to eat."],
      ["It broke apart", "It tastes the same. Push the pieces together and keep going."], ["Spitting a lot", "There's water on the food. Stand back, and turn the dial down a little."]],
    placed: c => `The salmon is on the plate already${c.skin === 0 ? ", with its skin up so that it stays crisp" : ""}.${c.count === 1 ? " The second piece goes in the fridge when it has cooled." : ""}`,
    reheat: rest => rest.length ? [
      `Put the ${join(rest)} on a plate, with a splash of water. Leave the salmon off for now. ${COVER_IT}`,
      `Microwave it on full power for ${press(1.5)}. Then stir it.`,
      "Add the salmon, cover it again, and give it 1 more minute.",
      `The rest should be steaming hot. ${MORE_HEAT} The salmon is fine warm or cold, because it's cooked already.`,
    ] : ["Eat the salmon cold, or cover it and microwave it on full power for 1 minute. Warm is fine, because it's cooked already."],
    item: { id: "salmon", group: "fresh", name: "Salmon", buy: "125 to 300 g, in 1 or 2 pieces", photo: "buy-salmon",
      or: "Any salmon pieces work, with or without skin. The skin goes crisp, so it's the better one. Frozen salmon needs a night in the fridge first." },
    tools: [{ id: "flip", group: "home", name: "Plastic egg flip" }], amount: "125 to 300 g of salmon in 1 or 2 pieces", food: [41, 0, 540],
  },

  chicken: {
    title: "Chicken", tool: "tongs", on: "on-chicken", photo: "pan-chicken-2",
    from: [["Cafe Delites", "https://cafedelites.com/chicken-thighs", "for browning the thighs in the pan"]],
    words: () => ({ it: "it", the: "the chicken", goes: "chicken goes", is: "is" }),
    beside: "tongs, a wooden spoon, the pan's lid, and a clean plate for the cooked chicken. Don't use the one that held it raw.",
    cook(add, c) {
      const [before, after] = CHICKEN_MINUTES[c.thick], quiet = before * 60 - 50;
      add(50, { photo: "pan-chicken-1", do: "Chicken in, smooth side down", more: "Use the tongs. Lay each piece down away from you, so that the oil can't splash you. Spread them flat, with gaps between them." });
      add(quiet / 2, { photo: "pan-chicken-1", heat: FRY, do: "Dial down. Leave it alone", more: `${capital(TURN_DOWN)}. Don't move the chicken. The bottom is browning.` });
      add(quiet / 2, { photo: "pan-chicken-1", do: "Don't touch it yet", more: "The edges turn white from the bottom up. That's how you can see it cooking." });
      add(45, { flip: true, photo: "pan-chicken-2", do: "Flip every piece", more: "Use the tongs. The side that's up now should be brown, like this. If a piece sticks, wait 30 seconds and try again." });
      add(after * 60 - 45, { photo: "pan-lid", do: "Lid on. Wash the tongs", more: "Use soap, because the tongs touched raw chicken. The lid keeps the heat in, so that the middle cooks through." });
      add(60, { photo: "plate-chicken-done", again: { photo: "pan-chicken-2", heat: FRY }, do: "Chicken out. Is it done?",
        more: "Put it on the clean plate. Cut into the thickest piece. It should be white all the way through, with no pink. If it isn't, put it back and press +1 min." });
    },
    next(c, after) {
      const [before, turned] = CHICKEN_MINUTES[c.thick];
      return [
        "When the chicken goes in, this page runs by itself. It beeps when there's something to do.",
        `It cooks on its smooth side for about ${before} minutes. Don't move it, so that it browns.`,
        `Then you flip it and put the lid on for about ${turned} minutes, so that the middle cooks through.`,
        `You cut into the thickest piece to check it. Then it waits on the clean plate while ${after}.`,
      ];
    },
    dry: c => ({
      id: "dry", photo: "chicken-raw", do: "Dry the chicken", choices: ["thick"], prompt: "Tap when it's dry and salted", takes: 3,
      how: [
        "Take 2 or 3 thigh fillets out of the packet and lay them flat on a plate. Don't rinse them, because that spreads germs.",
        "Press them dry with paper towel on every side. Wet chicken goes grey instead of brown.",
        `Sprinkle salt over both sides: ${c.sauce === "soy" ? "1 big pinch for all of it, because the soy sauce is salty too." : "1 big pinch for each piece."} Then wash your hands with soap.`,
      ],
    }),
    wet: () => "If the chicken looks wet again, press it dry with paper towel. Then wash your hands.",
    wrong: () => [["Still pink in the middle", "Put it back, put the lid on, and give it 2 more minutes. Chicken has to be cooked all the way through."],
      ["Stuck to the pan", "Wait 30 seconds. It lets go by itself when it has browned."], ["Spitting a lot", "There's water on the food. Stand back, and turn the dial down a little."]],
    reheat: rest => [
      `Put the ${join(["chicken", ...rest])} on a plate, with a splash of water. ${COVER_IT}`,
      `Microwave it on full power for ${press(2)}.`,
      `Turn the chicken over${rest.length ? " and stir the rest" : ""}. Cover it again, and give it 1 more minute.`,
      `Cut into the thickest piece. It should be steaming hot all the way through. ${MORE_HEAT}`,
    ],
    item: { id: "chicken", group: "fresh", name: "Chicken thighs", buy: "2 or 3 fillets, no bone (250 to 400 g)", photo: "buy-chicken",
      or: "Get boneless thigh fillets without skin. Breast works too, but it dries out, so cut it in half to make it thinner." },
    tools: [{ id: "tongs", group: "home", name: "Tongs with plastic tips" }], amount: "2 or 3 boneless chicken thighs (300 g)", food: [57, 0, 390],
  },
};

/* ---------- The sauce, and what else happens in the pan once the meat is out ---------- */

const CREAM = { id: "cream", group: "fresh", name: "Cream", buy: "300 ml, thickened or cooking cream", photo: "buy-cream", or: "Light cream works too, and it's less rich. Sour cream is fine as well." };
const PARMESAN = { id: "parmesan", group: "fresh", name: "Parmesan", buy: "Smallest pack, grated", photo: "buy-parmesan", or: "Leave it out, and add an extra pinch of salt." };
const MUSHROOM_ITEM = { id: "mushrooms", group: "fresh", name: "Mushrooms", buy: "About 8 (150 g), or a packet of sliced ones", photo: "buy-mushrooms", or: "Any kind works." };
const SOY = { id: "soy", group: "keeps", name: "Soy sauce", buy: "Smallest bottle", photo: "buy-soy" };
const HONEY = { id: "honey", group: "keeps", name: "Honey", buy: "Smallest jar or bottle", photo: "buy-honey" };

// garlic and lemon are butter sauces: what is left in the pan is the sauce. over and under are layers on the plate.
// The garlic stays whole for them, because it fries for a long time. In the other sauces it's chopped and goes in late, unless it's in the pan already from the steak.
const SAUCES = {
  garlic: { name: "Garlic butter", word: "garlic butter", from: ["RecipeTin Eats", "https://www.recipetineats.com/garlic-butter-salmon-recipe", "for the garlic butter"], means: "What's left in the pan", photo: "pan-butter", under: "on-butter", items: [], amount: "1 slice of butter (25 g)", food: [0, 0, 185] },
  lemon: { name: "Lemon butter", word: "lemon butter", means: "Butter, garlic and lemon", from: ["The Kitchn", "https://www.thekitchn.com/pan-seared-salmon-22947824", "for the lemon butter"], photo: "buy-lemon", under: ["on-butter", "on-lemon"], items: [], amount: "1 slice of butter (25 g)", food: [0, 0, 185] },
  mushrooms: { name: "Garlic mushrooms", word: "garlic mushrooms", means: "Fried in the same pan", from: ["The Kitchn", "https://www.thekitchn.com/garlic-mushrooms-264192", "for the garlic mushrooms"], photo: "pan-mushrooms-2", under: "on-butter", over: "on-mushrooms", mushrooms: true,
    items: [MUSHROOM_ITEM], amount: "about 8 mushrooms (150 g), 2 slices of butter (50 g)", food: [3, 2, 410] },
  creamy: { name: "Mushroom sauce", word: "mushroom sauce", means: "Mushrooms, garlic and cream", from: ["RecipeTin Eats", "https://www.recipetineats.com/mushroom-sauce/", "for the mushroom sauce"], photo: "pan-creamy", over: "on-creamy", mushrooms: true,
    items: [MUSHROOM_ITEM, CREAM, PARMESAN], amount: "about 8 mushrooms (150 g), half a mug of cream (125 ml), 2 big spoonfuls of grated parmesan, 1 slice of butter (25 g)", food: [14, 2, 580] },
  soy: { name: "Soy and honey", word: "soy & honey", means: "Sticky and sweet, good on rice", from: ["RecipeTin Eats", "https://www.recipetineats.com/honey-garlic-salmon/", "for the soy and honey sauce"], photo: "pan-glaze", under: "on-soy",
    items: [SOY, HONEY], amount: "2 tablespoons of honey, 1 tablespoon of soy sauce, 1 slice of butter (25 g)", food: [2, 0, 355] },
};

const isButter = c => c.sauce === "garlic" || c.sauce === "lemon";
const chopsGarlic = (meat, c) => meat !== "steak" && !isButter(c);
// The slice for the pan. The first one went in the mash, if there is any, and mushrooms get the last one.
const panButter = c => (SIDES[c.side].butter ? "your second slice" : c.sauce === "mushrooms" ? "your first slice" : "a slice") + " of butter";
// The greens cook in the pan unless the mushrooms need it. Then they go in the microwave.
const friesGreens = c => !!GREENS[c.greens].steps && (isButter(c) || c.sauce === "soy");
const wavesGreens = c => !!GREENS[c.greens].wave && !friesGreens(c);
// Frozen greens never fry. Without mushrooms to wait for, there's no quiet time for them at the pan. So they go in the microwave just before the oil
// goes in the pan, and stay hot in their covered bowl.
const greensFirst = c => !!GREENS[c.greens].frozen && !SAUCES[c.sauce].mushrooms;
// What goes in the microwave while something is in the pan: the greens first, then the side
const sideJob = c => {
  const job = SIDES[c.side].wave;
  return job && wavesGreens(c) ? { ...job, more: `Take the ${GREENS[c.greens].word} out first. ${job.more}` } : job;
};
const greensJob = c => wavesGreens(c) && { do: GREENS[c.greens].name + " in the microwave", more: `Give the covered bowl ${press(GREENS[c.greens].wave(c))}.` };
// The two jobs in the order that they get the microwave. Without a side to heat, the greens go in later, so that they're still hot on the plate.
const turns = c => sideJob(c) ? [greensJob(c), sideJob(c)] : [undefined, greensJob(c)];
const needsLemon = c => c.sauce === "lemon" || c.sauce === "soy" || c.greens === "salad" || (c.sauce === "garlic" && friesGreens(c));

// Gives a quiet minute at the pan to another job, such as the microwave. meanwhile is what the pan needs.
const host = (job, cue, meanwhile) => job ? { ...cue, do: job.do, more: `${job.more} ${meanwhile}` } : cue;

// Cooks the greens in what the meat left in the pan. first is the text as they go in, and last the cue for when they're soft.
function addGreens(add, c, { first, tool, job, last, spot }) {
  const splash = { photo: "pan-lid", do: "Splash of water in. Lid on", more: LID };
  if (c.greens === "asparagus") {
    add(60, { photo: "pan-6", do: "Asparagus in", more: first, spot });
    for (let minute = 1; minute < [4, 6][c.stalks]; minute++) {
      const roll = { photo: minute === 1 ? "pan-6" : "pan-7", do: "Roll it around", more: `Use the ${tool}, so that every side cooks.` };
      add(60, minute === 1 ? host(job, roll, "Then roll the asparagus around.") : roll);
    }
  } else if (c.greens === "beans") {
    add(90, { photo: "pan-beans-1", do: "Green beans in", more: first, spot });
    add(90, { photo: "pan-beans-1", do: "Stir them around", more: `Use the ${tool}, so that every side cooks.` });
    add(30, splash);
    add(120, host(job, { photo: "pan-lid", do: "Leave the lid on", more: "The steam softens the beans." }, "Leave the lid on the beans."));
    add(60, { photo: "pan-beans-2", do: "Lid off. Keep stirring", more: LID_OFF });
  } else {
    add(120, { photo: "pan-broccoli-1", do: "Broccoli in. Don't stir", more: first + " Flat sides down, so that they brown.", spot });
    add(30, splash);
    add(150, host(job, { photo: "pan-lid", do: "Leave the lid on", more: "The steam softens the broccoli." }, "Leave the lid on the broccoli."));
    add(60, { photo: "pan-broccoli-2", do: "Lid off. Keep stirring", more: LID_OFF });
  }
  const photo = { asparagus: "pan-7", beans: "pan-beans-2", broccoli: "pan-broccoli-2" }[c.greens];
  add(40, { photo, do: "Easy to cut?", more: "Lift out the thickest piece and cut it on your plate. If it's still hard, put it back and press +1 min." });
  add(20, { photo, ...last });
}

// Browns the mushrooms. jobs are two things to do while they brown: one that takes up to 4 minutes, and one of up to 2.
function addMushrooms(add, first, jobs, spot) {
  add(60, { photo: "pan-mushrooms-1", do: "Mushrooms in", more: first + " Spread them out flat. They soak up the butter, which is normal.", spot });
  add(120, host(jobs[0], { photo: "pan-mushrooms-1", do: "Leave them alone", more: "They only go brown if you don't stir." }, "Leave the mushrooms alone, so that they brown."));
  add(120, { photo: "pan-mushrooms-1", do: "Stir them. Then leave them", more: "They let out some water, which is normal. It bubbles away." });
  add(90, host(jobs[1], { photo: "pan-mushrooms-2", do: "Stir them again", more: "They should be brown on both sides, like this. If they're still wet, press +1 min." }, "Then stir the mushrooms."));
}

function addSauce(add, meat, c) {
  const { words, tool } = MEATS[meat], { the, is } = words(c), G = GREENS[c.greens], job = sideJob(c);
  const steak = meat === "steak", soy = c.sauce === "soy", creamy = c.sauce === "creamy", fried = friesGreens(c), chopped = chopsGarlic(meat, c);
  const melt = steak ? `When ${the} ${is} out, leave the melted butter and garlic in the pan.` : `When ${the} ${is} out, melt ${panButter(c)} in the same pan${chopped ? "" : ", with the garlic"}. Wait until it foams.`;
  const wave = [greensJob(c) && !greensFirst(c) && greensJob(c).do.replace(" in the", ": put the covered bowl in the") + " while they brown.", job && job.do + ". " + job.more].filter(Boolean);
  const glaze = [soy && "Turn the dial down to MED and tip in the soy and honey from the mug. Stir for a minute, until it's sticky like syrup. Then turn the pan off at the wall."].filter(Boolean);
  let spot;
  if (fried) spot = { id: c.greens, name: `Cook the ${G.word}`, photo: { asparagus: "pan-7", beans: "pan-beans-2", broccoli: "pan-broccoli-2" }[c.greens], heat: FRY,
    how: [`${melt} Add the ${G.word} and a pinch of salt.`, ...G.steps, ...wave, `Lift out the thickest piece and cut it on a plate. When it's soft, ${soy ? "take it all out" : "turn the pan off at the wall"}.`, ...glaze] };
  else if (SAUCES[c.sauce].mushrooms) spot = { id: "mushrooms", name: creamy ? "Make the mushroom sauce" : "Cook the mushrooms", photo: SAUCES[c.sauce].photo, heat: FRY,
    how: [melt + " Add the mushrooms and spread them out flat.", "Leave them alone for 2 minutes at a time, so that they brown. They let out water first, and it bubbles away.", ...wave,
      creamy ? `When they're brown, ${chopped ? "stir in the garlic for a minute. Then " : ""}turn the dial down to MED, and stir in the mug of cream and parmesan. Let it bubble until it coats the back of the spoon.${steak ? "" : ` Put ${the} back in at the end.`}`
        : `When they're brown, stir in the last slice of butter${chopped ? ", the garlic" : ""} and a big pinch of salt.`,
      PAN_IS_OFF.replace("it", "the pan")] };
  else if (soy) spot = { id: "sauce", name: "Make the sauce", photo: "pan-glaze", heat: LOW, how: [melt, ...wave, ...glaze] };

  if (!steak) add(40, { photo: chopped ? "pan-melt" : "pan-butter", do: chopped ? "Butter in" : "Butter and garlic in",
    more: `Put ${panButter(c)}${chopped ? "" : " and both pieces of garlic"} in the same pan. Wait until the butter has melted and foams.`, spot });
  const first = steak ? "Put them in the same pan. Leave the melted butter and garlic in there." : "Put them in the melted butter.", began = steak && spot;

  if (SAUCES[c.sauce].mushrooms) {
    addMushrooms(add, first, creamy ? turns(c) : [greensJob(c), job], began); // garlic mushrooms are done too soon for the later turn
    if (creamy) {
      if (chopped) add(50, { photo: "pan-mushrooms-2", do: "Garlic in. Keep stirring", more: "Stir the chopped garlic in until it smells good and starts to turn golden. That takes less than a minute." });
      add(60, { photo: "pan-creamy", heat: LOW, do: "Dial to MED. Cream in", more: "Tip in the mug of cream and parmesan. Stir, and scrape up the brown bits." });
      if (meat === "chicken") add(150, { photo: "pan-creamy-chicken", do: "Chicken back in", more: "Add the juice from its plate too. Let it bubble gently, and keep spooning the sauce over the chicken." });
      else add(steak ? 90 : 60, { photo: "pan-creamy", do: "Let it bubble gently", more: "Stir it now and then. It's ready when it coats the back of the spoon." });
      if (meat === "salmon") add(45, { photo: "pan-creamy-salmon", do: "Salmon back in", more: `Lay it on the sauce${c.skin === 0 ? ", with its skin up so that it stays crisp" : ""}. It only has to warm up.` });
      add(30, { photo: steak ? "pan-creamy" : "pan-creamy-" + meat, heat: PAN_OFF, do: "Taste it. Pan off", more: TASTE });
    } else {
      add(chopped ? 75 : 45, chopped ? { photo: "pan-mushrooms-2", do: "Butter and garlic in", more: "Add the last slice of butter, the chopped garlic and a big pinch of salt. Keep stirring, until the garlic is golden." }
        : { photo: "pan-mushrooms-2", do: "Last slice of butter in", more: "Add a big pinch of salt too. Stir until the mushrooms are shiny." });
      add(20, { photo: "pan-mushrooms-2", heat: PAN_OFF, do: "Pan off", more: PAN_IS_OFF + " Leave the butter in the pan, because it's your sauce." });
    }
    return;
  }
  if (fried) addGreens(add, c, {
    first: first.replaceAll("them", G.it) + " Add a pinch of salt.", tool, job, spot: began,
    last: soy ? { do: `Take ${G.it} out`, more: `Put ${G.it} on your dinner plate. Leave the butter in the pan, because the sauce goes in there.` }
      : { heat: PAN_OFF, do: "Pan off", more: PAN_IS_OFF + " Leave the butter in the pan, because it's your sauce." },
  });
  else if (!soy && steak) add(120, host(job, { photo: "rest", heat: PAN_OFF, do: "Pan off. Let it rest", more: `${PAN_IS_OFF} If you cut ${the} now, the juice runs out.` }, "Turn the pan off at the wall."));
  else if (!soy) add(job ? 60 : 20, host(job, { photo: "pan-butter", heat: PAN_OFF, do: "Pan off", more: PAN_IS_OFF + " Leave the butter and garlic in the pan, because they're your sauce." }, "Turn the pan off at the wall."));
  else if (job) add(60, host(job, { photo: chopped ? "pan-melt" : "pan-butter", heat: LOW, more: "" }, "Turn the pan's dial down to MED."));
  if (soy) {
    add(75, { photo: "pan-glaze", heat: LOW, do: "Dial to MED. Soy and honey in", more: "Tip in the mug. It bubbles up straight away. Keep stirring until it's sticky, like syrup.", spot: fried ? undefined : began });
    if (meat === "chicken") add(45, { photo: "pan-glaze-chicken", do: "Chicken back in", more: "Add the juice from its plate too. Turn each piece over until it's shiny all over." });
    add(20, { photo: meat === "chicken" ? "pan-glaze-chicken" : "pan-glaze", heat: PAN_OFF, do: "Pan off", more: PAN_IS_OFF });
  }
}

/* ---------- Meat with a sauce, greens and a side ---------- */

const BUTTER = { id: "butter", group: "keeps", name: "Butter", buy: "Smallest block", photo: "buy-butter" };
const GARLIC_BULB = { id: "garlic", group: "keeps", name: "Garlic", buy: "1 bulb", photo: "buy-garlic" };
const LEMON = { id: "lemon", group: "keeps", name: "Lemon", buy: "1", photo: "buy-lemon" };
// What every dinner needs from the kitchen. pot and microwave are only for the dinners that use them.
const kitchen = (c, pot = SIDES[c.side].pot) => [
  { id: "salt", group: "home", name: "Table salt" },
  { id: "oil", group: "home", name: "Cooking oil, like canola" },
  { id: "pepper", group: "home", name: "Pepper" },
  { id: "pan", group: "home", name: "Electric pan and its lid" },
  ...(pot ? [{ id: "pot", group: "home", name: "Electric pot, its lid and basket" }, { id: "bowl", group: "home", name: "Big bowl" }] : []),
  ...(SIDES[c.side].wave || wavesGreens(c) ? [{ id: "microwave", group: "home", name: "Microwave" }] : []),
  { id: "knife", group: "home", name: "Sharp knife" },
  { id: "board", group: "home", name: "Chopping board" },
  { id: "spoon", group: "home", name: "Wooden or plastic spoon" },
  { id: "towel", group: "home", name: "Paper towel" },
];
const swappable = (item, slot) => item && { ...item, slot };
const extras = c => [swappable(GREENS[c.greens].item, "greens"), ...(SIDES[c.side].items ?? []).map((item, i) => i ? item : swappable(item, "side"))].filter(Boolean);

// The bowl of greens, garlic, butter and lemon, which every dinner with a sauce from the pan starts with
const greensPrep = c => { const G = GREENS[c.greens]; return G.prep && G.prep + (wavesGreens(c) ? COVERED.replace("it", G.it) : ""); };
// Frozen greens in the microwave, as a step of their own. lid is what covers the bowl, and after what happens next.
const fromFreezer = ({ greens }, lid, after) => { const G = GREENS[greens]; return {
  id: "greens", photo: G.bowl, do: G.name + " in the microwave", prompt: "Tap when it's running", takes: 1, how: [
    `Put 2 big handfuls of frozen ${G.word} (150 g) in a bowl. Add 2 tablespoons of water.`,
    `Put ${lid} on top, and put the bowl in the microwave.`,
    `On full power, give it ${press(G.frozen)}. ${after}`,
  ],
}; };
// The last steps for greens from the microwave. put says where they go.
const fromBowl = ({ frozen, it }, put) => ["Take the plate off the bowl, away from you, because the steam is hot. Tip the water out.", ...(frozen ? [
  "Squeeze the beans out of one pod. They should be hot and soft. If they aren't, stir the pods and give them another minute in the microwave.",
  put + ". Taste one before you add salt, because most packets are salted already.",
  "Eat only the beans inside, and leave the pods.",
] : [
  `Push a fork into the thickest piece. If it's still hard, give ${it} another minute in the microwave.`,
  put + ", with a pinch of salt.",
])];
function butterPrep(uses) {
  const count = uses.length;
  return `<b>Butter:</b> ${count === 1 ? `1 slice, 1 cm thick. It's for ${uses[0]}.` : `${count} slices, 1 cm thick: one for ${join(uses, " and one for ").replaceAll(", ", ", one for ")}.`}`;
}

const OVER = { mash: "into the dip in the mash", leftover: "into the dip in the mash", small: "over the potatoes", chunks: "over the potatoes", rice: "over the rice", pasta: "over the pasta" };
const SIDE_NAMES = { mash: "Mash", leftover: "Mash", small: "Potatoes", chunks: "Potatoes", rice: "Rice", pasta: "Pasta" };

// The last frame: the sauce goes on, and the cook tastes it
function sauceOn(meat, c) {
  const { the } = MEATS[meat].words(c), over = OVER[c.side], greens = friesGreens(c) ? " and " + GREENS[c.greens].word : "";
  const everywhere = `over ${the}${greens}${over ? (greens ? ", and " : " and ") + over : ""}`;
  const juice = meat === "steak" ? [`Tip in the juice that ${the} left on the plate, and stir. If there isn't any, skip this.`] : [];
  const skin = meat === "salmon" && c.skin === 0 ? " You can eat the skin, or peel it off." : "";
  const taste = extra => `Add some pepper, then taste it. If it's bland, add a pinch of salt${extra}.${skin}`;
  return {
    garlic: { do: "Pan butter on top", how: ["The melted butter that's still in the pan is your sauce. You don't need any more butter.", ...juice, `Spoon it ${everywhere}. Add a pinch of salt and some pepper.`, LAST_BIT] },
    lemon: { do: "Lemon butter on top", how: ["Squeeze about a teaspoon of lemon into the butter that's left in the pan, and stir. Catch the pips in your other hand.", `Spoon it ${everywhere}. You don't need any more butter.`, taste(" and more lemon"), LAST_BIT] },
    mushrooms: { do: "Mushrooms on top", how: [...juice, `Spoon the mushrooms over ${the}, and the butter from the pan ${over ?? "over it"}.`, taste(""), LAST_BIT] },
    creamy: { do: "Sauce on top", how: [...juice, `Spoon the mushrooms and sauce over ${the}${over ? " and " + over : ""}. Use as much as you like. The rest keeps in the fridge for 3 days.`, taste(""), LAST_BIT] },
    soy: { do: "Sticky sauce on top", how: [...juice, `Spoon the sauce ${everywhere}. Do it straight away, because it gets thicker as it cools.`, "Taste it. If it's too sweet, squeeze on some more lemon.", LAST_BIT] },
  }[c.sauce];
}

const meatPlan = meat => c => {
  const M = MEATS[meat], S = SAUCES[c.sauce], G = GREENS[c.greens], D = SIDES[c.side], steak = meat === "steak", { the, it } = M.words(c);
  const fried = friesGreens(c), first = greensFirst(c), soy = c.sauce === "soy", creamy = c.sauce === "creamy", chopped = chopsGarlic(meat, c);
  // The steak is salted 40 minutes ahead. Boiling potatoes takes longer than that anyway, and with a quicker side the cook may skip it.
  const early = steak && (D.pot || c.early === 0);
  const layers = has => plate(has.sauce && S.under, has.side && D.on, has.greens && G.on, has.meat && M.on, has.sauce && S.over), full = layers({ meat: true, side: true, greens: true, sauce: true });

  const ask = [...(steak ? ["count", "thick", "fat", "done"] : meat === "salmon" ? ["count", "skin"] : []), ...(c.greens === "asparagus" ? ["stalks"] : []), ...(steak && !D.pot ? ["early"] : [])];
  const got = ask.length ? [{ photo: steak ? "salted" : M.item.photo, do: "What did you get?", more: steak ? `Leave ${the} in the packet for now, so that your hands stay clean. Tap these until they match.` : "Tap these until they match.",
    choices: ask, prompt: "Tap up here when it's right", takes: 1 }] : [];
  const salt = steak && {
    id: "salt", photo: "salted", do: `Salt ${the}`, takes: 4, spot: `Salt ${the}`,
    how: [
      `Take ${the} out of the packet. If there's a soft pad underneath, throw it away.`,
      `Press ${the} dry with paper towel. The white strip along one edge is fat, not skin. Leave it on.`,
      `Put ${it} on a plate. Sprinkle salt over both sides and the edges: ${saltFor(c)}`,
      WASH,
      ...(early ? [`Put the plate in the fridge for 40 minutes. Don't cover ${it}.`] : []),
    ],
    ...(early ? { onLeave: { id: "steak", minutes: D.pot ? 40 : 34, photo: "salted", rings: !D.pot } } : {}),
  };

  const uses = [D.butter, steak ? "the steak" : creamy ? "the mushrooms" : S.mushrooms ? "frying the mushrooms" : fried ? "the " + G.word + " and the sauce" : "the sauce", c.sauce === "mushrooms" && (steak ? "the mushrooms" : "the end")].filter(Boolean);
  const prep = [
    ...(D.prep ? [D.prep] : []),
    ...(S.mushrooms ? [mushroomPrep(c)] : []),
    {
      id: "ready", do: "Get the rest ready", takes: !G.prep || first ? 4 : G.frozen ? 5 : 6,
      photo: ["board-empty", G.board, chopped ? "b-garlic-chopped" : "b-garlic", "b-butter-" + uses.length, needsLemon(c) && "b-lemon"].filter(Boolean),
      labels: [[73, 10.5, "Garlic"], [73, 46, "Butter"], ...(needsLemon(c) ? [[73, 80, "Lemon"]] : [])],
      how: [!first && greensPrep(c), chopped ? CHOPPED_GARLIC : GARLIC, butterPrep(uses) + (needsLemon(c) ? " <b>Lemon:</b> cut in half. You need one half." : ""),
        `<b>Next to the pan:</b> ${fried && G.water ? "a quarter of a mug of water, " : ""}${M.beside}`].filter(Boolean),
      wrong: [SPROUTS],
    },
    ...(creamy ? [{
      id: "mix", photo: "mug-cream", do: "Measure the cream", takes: 1,
      how: ["Fill a mug halfway with cream (125 ml).", "Stir in 2 big spoonfuls of grated parmesan.", "Put the mug next to the pan."],
    }] : []),
    ...(soy ? [{
      id: "mix", photo: "mug-soy", do: "Mix the sauce", takes: 2,
      how: ["Put 2 tablespoons of honey and 1 tablespoon of soy sauce in a mug.", "Squeeze in a little lemon, about 2 teaspoons. Catch the pips in your other hand.",
        `${chopped ? "Add the chopped garlic. " : ""}Stir until it's all one colour. Put the mug next to the pan.`],
    }] : []),
  ];
  prep[0] = { ...prep[0], spot: { id: "ready", photo: prep.find(frame => frame.id === "ready").photo, name: D.pot || steak ? "Get the rest ready" : "Get everything ready" } };

  const after = fried ? `the ${G.word} ${c.greens === "beans" ? "cook" : "cooks"} in the same pan, with the butter${chopped ? "" : " and garlic"}. ${soy ? "The soy and honey go in last" : ""}`.replace(/\. $/, "")
    : { garlic: "", lemon: "you melt the butter and garlic in the same pan", mushrooms: "the mushrooms cook in the same pan, with butter and garlic", creamy: "you make the mushroom sauce in the same pan", soy: "you make the sauce in the same pan" }[c.sauce];
  const drying = M.dry?.(c), heatFirst = !(D.whileHeating && drying); // drying the meat and mashing don't both fit in the 6 minutes
  const warming = [
    ...(heatFirst ? [] : [{ ...drying, spot: `Dry ${the}` }]),
    { ...heatPan(D.whileHeating ? "Make the mash while you wait." : drying ? `Get ${the} ready while you wait.` : steak && !early ? "Salt the steak while you wait." : "There's nothing else to do until then."),
      spot: D.whileHeating ? { id: "mash", photo: "bowl-mash", name: "Make the mash while the pan heats" } : drying ? { id: "dry", photo: drying.photo, name: `Dry ${the} while the pan heats` } : "Turn the pan on" },
    ...(D.whileHeating ? [D.whileHeating] : []),
    ...(heatFirst && drying ? [drying] : []),
    ...(steak && !early ? [{ ...salt, spot: undefined }] : []),
  ];

  // The salmon goes straight from the pan to the dinner plate, unless it goes back into a sauce. The others wait on a clean one.
  const placed = meat === "salmon" && !creamy, greensDone = fried && soy, has = { meat: placed, greens: greensDone }, plates = [];
  const serve = (part, frame) => { has[part] = true; plates.push({ takes: 1, ...frame, photo: layers(has) }); };
  if (D.serve) serve("side", { id: "plate-side", do: `${SIDE_NAMES[c.side]} ${placed || greensDone ? "beside it" : "first"}`, how: [...(placed ? [M.placed(c)] : []), ...D.serve] });
  if (G.on && !greensDone) serve("greens", { id: "plate-greens", do: `${G.name} ${D.serve || placed ? "beside it" : "first"}`, how: c.greens === "salad"
    ? ["Put them in the space that's left.", "Add a little oil, a squeeze of lemon and a pinch of salt."]
    : fried ? [`Put ${G.it} in the space that's left. Leave the butter in the pan, because it's your sauce.`, ...(steak ? [`Squeeze half the lemon over ${G.it}. Catch the pips in your other hand.`] : [])]
    : fromBowl(G, `Put ${G.it} in the space that's left`) });
  if (steak) serve("meat", M.slices(c));
  else if (!placed) serve("meat", { id: "plate-" + meat, do: M.title + " on the plate", how: [creamy || soy ? `Lift ${the} out of the pan, and put it in the space that's left.` : "Put the chicken in the space that's left. If it left some juice on its plate, tip that into the pan and stir."] });
  serve("sauce", { id: "plate-sauce", prompt: "Tap when you've eaten", ...sauceOn(meat, c) });
  plates[0].spot = { id: "plate", photo: full, name: "Put it on the plate" };

  // Rice from a packet and leftover mash have been heated for this dinner already, and shouldn't be heated again.
  const once = { rice: "rice", leftover: "mash" }[c.side], rest = [!once && D.word, G.wave && G.word, S.mushrooms && S.word].filter(Boolean);
  return { ...schedule([M.title, { slot: "sauce" }, { slot: "greens" }, { slot: "side" }], [
    ...got,
    ...(early ? [salt] : []),
    ...(D.start ?? []),
    ...prep,
    ...(D.finish ?? []),
    ...(early && !D.pot ? [{ waits: "steak", photo: "salted", do: "Nothing to do", more: `The salt is soaking into ${the}.`, video: true, prompt: "It rings when it's time to turn the pan on" }] : []),
    ...warming,
    overview(meat, M.photo, M.next(c, after)),
    ...(early && D.pot ? [{ waits: "steak", photo: "salted", do: "Nothing to do", more: `The salt is still soaking into ${the}.`, ahead: true, prompt: "Tap if you can't wait" }] : []),
    { ...PAN_WAIT, video: !D.pot },
    ...(first ? [fromFreezer(c, "a plate", "Then leave it in there with the plate on, so that it stays hot.")] : []),
    { ...oil([steak ? early ? `Take ${the} out of the fridge and press ${it} dry again with paper towel. Then wash your hands.` : `If ${the} ${M.words(c).is === "are" ? "look" : "looks"} wet again, press ${it} dry with paper towel. Then wash your hands.` : M.wet(c)], the),
      spot: { id: meat, photo: M.photo, name: `Cook ${the}`, frames: [...(first ? ["greens"] : []), "oil", meat] } },
    {
      run: timeline(SEAR, add => { M.cook(add, c); addSauce(add, meat, c); }), do: "At the pan", uses: "steak",
      wrong: [...M.wrong(c), ...(S.mushrooms ? [WET_MUSHROOMS] : []), ...(creamy ? [LUMPY, THIN] : []), ...(soy ? [["Sauce going black", "Turn the pan off at the wall and stir in a splash of water."]] : []), BLACK_BUTTER, SMOKING, FIRE],
    },
    ...plates,
    afterDinner(keepFor(c.side === "pasta" ? 2 : 3) + (once ? ` Throw away any ${once} that's left, because it shouldn't be heated twice.` : ""), D.pot),
  ]), later: leftovers(full, [...M.reheat(rest), ...(c.side === "rice" ? [RICE_WITH_IT] : [])]) };
};
const meatItems = meat => c => [MEATS[meat].item, ...extras(c), ...SAUCES[c.sauce].items, BUTTER, GARLIC_BULB, ...(needsLemon(c) ? [LEMON] : []), ...kitchen(c), ...MEATS[meat].tools];
const ONE_CLOVE = "1 big garlic clove";
const meatAmounts = meat => c => [MEATS[meat].amount, SAUCES[c.sauce].amount, chopsGarlic(meat, c) ? ONE_CLOVE : "2 garlic cloves", GREENS[c.greens].amount, SIDES[c.side].amount, needsLemon(c) && "half a lemon", "2 teaspoons of oil, salt and pepper"].filter(Boolean);
const total = foods => foods.reduce((sum, food) => sum.map((n, i) => n + food[i]), [0, 0, 0]);
const meatFood = meat => c => total([MEATS[meat].food, SAUCES[c.sauce].food, GREENS[c.greens].food, SIDES[c.side].food]);

/* ---------- Dinners with their own sauce ---------- */

// The part of a dinner that is the same for all of them: the side's pot, then the chopping, then the pan. The meat is cut last, while the pan heats,
// so that nothing else touches its board, and its salt has no time to draw out water. meat is that frame, with the name of its part of the clock.
const inOrder = (c, { side: D = SIDES[c.side], ask = [], chop, meat: { name, wait, ...meat }, next, the, run, wrong, plates, title, keep }) => {
  const [begin, ...rest] = [...(D.prep ? [D.prep] : []), ...chop], mash = D.whileHeating;
  return schedule(title, [
    ...ask, ...(D.start ?? []),
    { ...begin, spot: { photo: chop[0].photo, id: "ready", name: D.pot ? "Get the rest ready" : "Get everything ready" } }, ...rest,
    ...(D.finish ?? []),
    ...(mash ? [{ ...meat, spot: name }] : []), // cutting the meat and mashing don't both fit in the 6 minutes
    { ...heatPan(mash ? "Make the mash while you wait." : wait), spot: mash ? { id: "mash", photo: "bowl-mash", name: "Make the mash while the pan heats" } : { id: meat.id, photo: meat.photo, name: name + " while the pan heats" } },
    mash ?? meat,
    next.frame,
    { ...PAN_WAIT, video: !D.pot },
    { ...oil([], the), spot: { id: next.frame.id, name: next.name, photo: next.frame.photo, frames: ["oil", next.frame.id] } },
    { run, do: "At the pan", wrong: [...wrong, SMOKING, FIRE] },
    ...plates,
    afterDinner(keep, D.pot),
  ]);
};
// Puts the parts on the plate one after another. steps are [part, frame], and layers are the parts' layers from the bottom up.
function servings(layers, steps) {
  const has = {}, on = all => plate(...Object.entries(layers).map(([part, layer]) => (all || has[part]) && layer));
  const frames = steps.filter(Boolean).map(([part, frame]) => { has[part] = true; return { takes: 1, ...frame, photo: frame.photo ?? on() }; });
  frames[0].spot = { id: "plate", photo: on(true), name: "Put it on the plate" };
  frames.at(-1).prompt = "Tap when you've eaten";
  return frames;
}
const boardOf = (c, butter, lemon, garlic = true) => ["board-empty", GREENS[c.greens].board, garlic && "b-garlic-chopped", "b-butter-" + butter, lemon && "b-lemon"].filter(Boolean);
// What is on the board moves away before raw meat touches it. small is what goes next to the pan.
const clearBoard = (c, small) => c.greens === "salad" ? `Move the ${small} to a small plate, and the leaves and lemon to a bowl, away from the raw meat.` : `Move the ${small} to a small plate, next to the pan.`;
// The greens of a second dinner, which are cooked fresh
const freshGreens = c => { const G = GREENS[c.greens]; return G.wave && `Cook the ${G.word} first. Put ${G.it} in a bowl with 2 tablespoons of water and a plate on top, and microwave ${G.it} for ${press(G.frozen ?? G.wave(c))}.`; };
// people is for a dinner on 2 plates
function greensOn(c, people) {
  const G = GREENS[c.greens], put = people ? `Share ${G.it} between the 2 plates` : `Put ${G.it} in the space that's left`;
  return { id: "plate-greens", do: G.name + " beside it", how: c.greens === "salad" ? [put + ".", "Add a little oil, a squeeze of lemon and a pinch of salt."] : fromBowl(G, put) };
}

function stroganoffPlan(c) {
  const D = c.side === "pasta" ? pastaFor(2) : SIDES[c.side], G = GREENS[c.greens], [first, last] = turns(c), uses = [D.butter, "the pan"].filter(Boolean);
  const run = timeline(SEAR, add => {
    add(60, { photo: "pan-strips-1", do: "Beef in. Don't touch it", more: POUR_IN });
    add(45, { photo: "pan-strips-2", do: "Turn the strips over", more: "Use the wooden spoon. It doesn't matter if you miss a few." });
    add(45, { photo: "plate-strips", heat: FRY, do: "Beef out. Dial down", more: `Put it all on the clean plate. It's still pink inside, and it finishes in the sauce. ${capital(TURN_DOWN)}.` });
    add(75, { photo: "pan-mushrooms-1", do: "Butter and mushrooms in", more: `Melt ${panButter(c)}, and scrape up the brown bits, because they're full of flavour. Add the mushrooms, and spread them out flat.`,
      spot: { id: "sauce", name: "Make the sauce", photo: "pan-stroganoff", how: [
        `When the beef is out, ${TURN_DOWN}. Melt ${panButter(c)}, add the mushrooms, and scrape up the brown bits.`,
        "Stir the mushrooms every 2 minutes, until they're brown. That takes about 5 minutes.",
        ...(greensJob(c) ? [greensJob(c).do + ". " + greensJob(c).more] : []),
        "Stir in the garlic and the flour. Then stir in the stock, a little at a time, and the mug of sour cream and mustard.",
        "Let it bubble gently for about 3 minutes, until it coats the back of the spoon. Put the beef back for the last minute, then turn the pan off at the wall.",
      ] } });
    add(150, host(first, { photo: "pan-mushrooms-1", do: "Leave them alone", more: "They soak up the butter, which is normal. They only go brown if you don't stir." }, "Leave the mushrooms alone, so that they brown."));
    add(75, { photo: "pan-mushrooms-2", do: "Stir until they're brown", more: "They let out some water, and it bubbles away. If they're still wet, press +1 min." });
    add(50, { photo: "pan-mushrooms-2", do: "Garlic and flour in", more: "Add the chopped garlic, and sprinkle the flour over everything. Keep stirring, until you can't see any white." });
    add(60, { photo: "pan-gravy", heat: LOW, do: "Dial to MED. Half the stock in", more: "Pour it in slowly while you stir. It goes thick and smooth." });
    add(45, { photo: "pan-gravy", do: "The rest of the stock in", more: "Keep stirring, and scrape the bottom of the pan." });
    add(60, { photo: "pan-stroganoff-1", do: "Sour cream in", more: "Tip in the mug of sour cream and mustard. It looks lumpy at first. Stir until it's smooth." });
    add(150, host(last, { photo: "pan-stroganoff-1", do: "Let it bubble gently", more: "Stir it now and then. It's ready when it coats the back of the spoon." }, "Then stir the sauce."));
    add(60, { photo: "pan-stroganoff", do: "Beef back in", more: "Add the juice from its plate too, and stir. One minute is enough, because longer makes it tough." });
    add(30, { photo: "pan-stroganoff", heat: PAN_OFF, do: "Taste it. Pan off", more: TASTE });
  });
  const side = D.word?.replace("leftover ", ""), pasta = c.side === "pasta";
  return { ...inOrder(c, {
    side: D, title: ["Beef stroganoff", { slot: "side" }, { slot: "greens" }],
    chop: [
      mushroomPrep(c),
      { id: "ready", photo: boardOf(c, uses.length, c.greens === "salad"), do: "Get the rest ready", takes: 5, labels: [[73, 10.5, "Garlic"], [73, 46, "Butter"]], how: [
        greensPrep(c),
        CHOPPED_GARLIC,
        butterPrep(uses) + (c.greens === "salad" ? " <b>Lemon:</b> cut in half. You need one half." : ""),
        "<b>Next to the pan:</b> a wooden spoon, the pan's lid, and a clean plate for the cooked beef.",
      ].filter(Boolean), wrong: [SPROUTS] },
      { id: "mix", photo: "board-measured", do: "Measure the sauce", takes: 3, labels: [[31, 9, "Stock"], [69, 9, "Sour cream"], [50, 90, "Flour"]], how: [
        "<b>Stock:</b> crumble half a beef stock cube into a mug. Fill it three-quarters with hot water, and stir.",
        "<b>Sour cream:</b> put 3 big spoonfuls in another mug, and stir in 1½ teaspoons of mustard.",
        "<b>Flour:</b> put 1 big spoonful in a small bowl.",
        "Put all three next to the pan.",
      ] },
    ],
    meat: { name: "Cut up the steak", wait: "Cut up the steak while you wait.", id: "strips", photo: "board-strips", do: "Cut up the steak", size: [.7, "Strip"], takes: 4, how: [
      clearBoard(c, "garlic and butter"),
      "Press the steak dry with paper towel. Cut off any thick white fat.",
      "Look for the thin lines running through the meat. Cut across them, into strips as thick as a pencil. Cut long ones in half.",
      "Put the strips on a plate next to the pan. Mix in 1 big pinch of salt and some pepper with your hands.",
      "Put the board and knife in the sink. " + WASH,
    ] },
    next: { name: "Cook the beef", frame: overview("beef", "pan-strips-2", [
      `When the beef goes in, this page runs by itself for ${Math.round(run.seconds / 60)} minutes. It beeps when there's something to do.`,
      "The beef only gets 2 minutes, and comes out while it's still pink. It cooks through in the sauce at the end.",
      "Then the mushrooms brown in butter in the same pan.",
      "The flour and stock turn into gravy, and the sour cream makes it creamy. The beef goes back in for the last minute.",
    ]) },
    the: "the beef", run, wrong: [WET_MUSHROOMS, LUMPY, THIN, ["Sauce too thick", "Stir in a splash of water."]],
    plates: servings({ side: D.on, main: "on-stroganoff", greens: G.on }, [
      D.serve && ["side", { id: "plate-side", do: SIDE_NAMES[c.side] + " first", how: D.serve }],
      G.on && ["greens", greensOn(c)],
      ["main", { id: "plate-main", do: "Stroganoff on top", how: [`Spoon about half of it onto the plate${side ? `, next to the ${side} and a little over it` : ""}.`, "Leave the rest in the pan. It's tomorrow's dinner.", LAST_BIT] }],
    ]),
    keep: `Put the rest of the stroganoff${pasta ? " and the pasta" : ""} in a container, and in the fridge within 2 hours. It keeps for ${pasta ? 2 : 3} days. To heat it, open this page again and tap <b>Heat the leftovers</b>.`,
  }), later: leftovers(plate(side && D.on, "on-stroganoff"), [
    freshGreens(c),
    `Put the stroganoff${pasta ? " and the pasta" : ""} in a bowl, and stir in a splash of water. Cover it with a microwave cover or a plate.`,
    `Microwave it on full power for ${press(2)}. Stir it, and give it 1 more minute. If it isn't steaming hot, keep going for 30 seconds at a time.`,
    "Stop as soon as it's hot, because the beef goes tough.",
    ...(pasta ? [] : ["It's good on toast too, or with a new packet of rice."]),
  ].filter(Boolean)) };
}

function curryPlan(c) {
  const D = SIDES[c.side], G = GREENS[c.greens], [first, last] = turns(c), uses = [D.butter, "the pan"].filter(Boolean);
  const run = timeline(SEAR, add => {
    add(120, { photo: "pan-pieces-1", do: "Chicken in. Don't touch it", more: POUR_IN });
    add(90, { photo: "pan-pieces-2", do: "Turn the pieces over", more: "Use the wooden spoon. It doesn't matter if you miss a few." });
    add(50, { photo: "plate-pieces", heat: FRY, do: "Chicken out. Dial down", more: `Put it all on the clean plate. It's still raw inside, and it finishes in the sauce. ${capital(TURN_DOWN)}.` });
    add(80, { photo: "pan-curry-1", do: "Butter and curry paste in", more: `Melt ${panButter(c)}, and add 5 big spoonfuls of paste, about half the jar. Stir for a minute, and scrape up the brown bits.`,
      spot: { id: "sauce", name: "Make the sauce", photo: "pan-curry-2", how: [
        `When the chicken is out, ${TURN_DOWN}. Melt ${panButter(c)}, and stir half the jar of curry paste in it for a minute.`,
        "Add the tomato and water, and the chicken.",
        "Turn the dial down to MED and put the lid on. Let it bubble gently for 15 minutes, with a stir now and then. Leave a gap under the lid for the second half, so that the sauce gets thicker.",
        ...turns(c).filter(Boolean).map(job => job.do + ". " + job.more),
        "Stir in half the cream for a minute or two. Cut the biggest piece of chicken in half on a plate to check that it's white, then turn the pan off at the wall.",
      ] } });
    add(60, { photo: "pan-curry-2", do: "Tomato, water and chicken in", more: "Tip in the mug, then the chicken and the juice from its plate. Stir, and scrape the bottom of the pan." });
    add(210, { photo: "pan-lid", heat: LOW, do: "Dial to MED. Lid on", more: "Let it bubble gently for 15 minutes, so that the chicken soaks up the sauce. There's nothing to do until the beep." });
    add(240, { photo: "pan-curry-2", do: "Stir it. Lid back on", more: "Scrape the bottom, so that nothing sticks." });
    const gap = "Lay the lid back with a gap on one side. The steam gets out, and the sauce gets thicker.";
    add(240, host(first, { photo: "pan-curry-2", do: "Stir it. Lid half off", more: gap }, "Then stir the curry, and lay the lid back with a gap for the steam."));
    add(210, host(last, { photo: "pan-curry-2", do: "Stir it again", more: gap }, "Then stir the curry, and lay the lid back with a gap."));
    add(90, { photo: "pan-curry-3", do: "Lid off. Cream in", more: "Pour in half of the carton (150 ml). Stir until it's all one colour, and let it bubble." });
    add(50, { photo: "pan-curry-3", do: "Is it done?", more: "Cut the biggest piece in half on your dinner plate, with a clean knife. It should be white all through. If it isn't, put it back and press +1 min." });
    add(30, { photo: "pan-curry-3", heat: PAN_OFF, do: "Taste it. Pan off", more: TASTE });
  });
  const side = D.word?.replace("leftover ", "");
  return { ...inOrder(c, {
    title: ["Butter chicken", { slot: "side" }, { slot: "greens" }],
    chop: [
      { id: "ready", photo: boardOf(c, uses.length, c.greens === "salad", false), do: "Get the rest ready", takes: 5, labels: [[73, 46, "Butter"]], how: [
        greensPrep(c),
        butterPrep(uses) + (c.greens === "salad" ? " <b>Lemon:</b> cut in half. You need one half." : ""),
        "<b>Tomato:</b> stir 2 big spoonfuls of tomato paste (50 g) into three-quarters of a mug of water.",
        "<b>Next to the pan:</b> that mug, the curry paste, the cream, a wooden spoon, the pan's lid and a clean plate.",
      ].filter(Boolean) },
    ],
    meat: { name: "Cut up the chicken", wait: "Cut up the chicken while you wait.", id: "pieces", photo: "board-pieces", do: "Cut up the chicken", size: [3, "Piece"], takes: 5, how: [
      clearBoard(c, "butter"),
      "Take out 4 thigh fillets (500 g). Don't rinse them, because that spreads germs.",
      "Cut each one into strips about 3 cm wide, then cut the strips into pieces.",
      "Put the pieces on another plate, next to the pan. Mix in 2 big pinches of salt with your hands.",
      "Put the board and knife in the sink. " + WASH,
    ] },
    next: { name: "Brown the chicken", frame: overview("chicken", "pan-pieces-2", [
      `When the chicken goes in, this page runs by itself for ${Math.round(run.seconds / 60)} minutes. It beeps when there's something to do.`,
      "The chicken browns for a few minutes and comes out while it's still raw inside.",
      "The butter, curry paste and tomato go in the same pan. Then the chicken goes back, and cooks in the sauce for 15 minutes.",
      "The cream goes in at the end.",
    ]) },
    the: "the chicken", run, wrong: [["Curry paste sticking", "Stir in a splash of water, and scrape the bottom."], ["Sauce too thick", "Stir in a splash of water."], THIN,
      ["Spitting a lot", "Put the lid on, or turn the dial down a little."]],
    plates: servings({ side: D.on, main: "on-curry", greens: G.on }, [
      D.serve && ["side", { id: "plate-side", do: SIDE_NAMES[c.side] + " first", how: D.serve }],
      G.on && ["greens", greensOn(c)],
      ["main", { id: "plate-main", do: "Butter chicken on top", how: [`Spoon about a third of it onto the plate${side ? `, next to the ${side} and a little over it` : ""}.`, "Leave the rest in the pan. It's 2 more dinners.", LAST_BIT] }],
    ]),
    keep: "Put the rest in 2 containers, and in the fridge within 2 hours. It keeps for 3 days, or 3 months in the freezer. To heat it, open this page again and tap <b>Heat the leftovers</b>.",
  }), later: leftovers(plate(side && D.on, "on-curry"), [
    "Is it frozen? Move it to the fridge the night before.",
    freshGreens(c),
    `Put the butter chicken in a bowl, and cover it with a microwave cover or a plate. Microwave it on full power for ${press(2)}. Stir it, then give it 1 more minute.`,
    `Cut a big piece of chicken in half. It should be steaming hot in the middle. ${MORE_HEAT}`,
    RICE_WITH_IT,
  ].filter(Boolean)) };
}

// How many burgers to make. The second one is for the fridge, for somebody else, or for the same bun.
const BURGERS = {
  one: { name: "Just 1", word: "Cheeseburger", means: "125 g of mince", photo: ["plate", "on-burger"] },
  later: { name: "1 now, 1 later", word: "2 cheeseburgers", means: "One goes in the fridge", photo: "box-burger" },
  people: { name: "2 now", word: "2 cheeseburgers", means: "One each, or both for you", photo: ["plate", "on-burgers"] },
  double: { name: "Double", word: "Double cheeseburger", means: "2 in one bun", photo: "pan-patties-3" },
};
const twoBuns = c => c.burgers === "later" || c.burgers === "people";
// What goes on the bun. Each one has something sour in it, because the cheese and the butter are rich.
const SPREADS = {
  gherkins: { name: "With gherkins", word: "gherkin sauce", means: "Mayonnaise, ketchup and gherkins", photo: "board-sauce", open: "burger-open", sour: "gherkins cut",
    item: { id: "gherkins", group: "keeps", name: "Gherkins", buy: "1 jar, whole or sliced", photo: "buy-gherkins", or: "Any pickled cucumbers, sweet or dill. Some jars only say cucumbers." } },
  lemon: { name: "With lemon", word: "burger sauce", means: "Mayonnaise, ketchup and lemon juice", photo: "board-sauce-plain", open: "burger-open-plain", sour: "lemon juice cuts", item: LEMON },
  mustard: { name: "With mustard", word: "mustard sauce", means: "Ketchup and mustard, without mayonnaise", photo: "board-sauce-mustard", open: "burger-open-mustard", sour: "mustard cuts",
    item: { id: "mustard", group: "keeps", name: "Mustard", buy: "Smallest jar. Yellow (American) mustard is the mildest", photo: "buy-mustard", or: "Any smooth mustard. Use less of a hot one." } },
};
const secondBurger = c => ({
  id: "later", photo: "box-burger", name: "Heat the second one", how: [
    "Put the burger and its mushrooms on a plate. " + COVER_IT,
    `Microwave them on full power for ${press(1)}.`,
    "Turn the burger over, spoon the mushrooms onto it, and lay a slice of cheese over them. Cover it again, and give it 30 seconds more.",
    "It should be steaming hot in the middle. " + MORE_HEAT,
    `Toast the bun in a toaster, or warm it in the microwave for 10 seconds. Then build the burger like the first one, with the rest of the sauce${c.spread === "gherkins" ? " and the gherkins" : ""}.`,
  ],
});

// The sauce for 1 bun or for 2. It's made while the board is still free, because gherkins and lemon need that.
const NO_MAYO = ["No mayonnaise", "Mix ketchup and mustard instead, with twice as much ketchup as mustard."];
const burgerSauce = (c, two) => ({
  id: "mix", photo: SPREADS[c.spread].photo, do: "Mix the burger sauce", ...{
    gherkins: { takes: 3, how: [
      `Cut ${two ? "1 gherkin into tiny bits, about 1 big spoonful. Cut another one" : "half a gherkin into tiny bits. Cut the other half"} into slices as thick as a coin.`,
      `Put ${two ? "2 big spoonfuls of mayonnaise and 1 of ketchup" : "1 big spoonful of mayonnaise and half a spoonful of ketchup"} in a small bowl. Stir in the tiny bits, some pepper and ${two ? "half a teaspoon" : "a few drops"} of juice from the jar.`,
      "Put the slices on a small plate next to the bowl, so that the board is free.",
    ], wrong: [["They were sliced already", `Cut up about ${two ? 6 : 3} slices for the sauce, and keep ${two ? 6 : 3} for the ${two ? "burgers" : "burger"}.`], NO_MAYO] },
    lemon: { takes: 2, how: [
      `Put ${two ? "2 big spoonfuls of mayonnaise and 1 of ketchup" : "1 big spoonful of mayonnaise and half a spoonful of ketchup"} in a small bowl, with some pepper.`,
      `Squeeze ${two ? "1 teaspoon" : "half a teaspoon"} of juice out of half a lemon, and stir it in.`,
      "Taste it. If it's too sweet, add a little more lemon. Then move the bowl away, so that the board is free.",
    ], wrong: [["No lemon", "Use vinegar instead. Any kind works."], NO_MAYO] },
    mustard: { takes: 2, how: [
      `Put ${two ? "2 big spoonfuls of ketchup and 1 of mustard" : "1 big spoonful of ketchup and half a spoonful of mustard"} in a small bowl, with some pepper, and stir it.`,
      "Is it Dijon or hot English mustard? Start with only 1 teaspoon, because it's much stronger.",
      "Taste it, and add more of either one until you like it. Then move the bowl away, so that the board is free.",
    ] },
  }[c.spread],
});

function burgerPlan(c) {
  const D = SIDES[c.side], G = GREENS[c.greens], greens = greensJob(c), uses = [D.butter, "the mushrooms"].filter(Boolean);
  const two = c.burgers !== "one", later = c.burgers === "later", people = c.burgers === "people";
  const it = two ? "them" : "it", the = two ? "the burgers" : "the burger", patties = two ? "pan-patties-" : "pan-patty-", done = patties + (later ? 4 : 3);
  const second = secondBurger(c), first = [c.greens === "salad" && "a few of the salad leaves", c.spread === "gherkins" && "3 gherkin slices"].filter(Boolean); // first is what goes under the burger
  const check = `Lift ${later ? "the plain one" : two ? "the thicker one" : "it"} onto a plate and cut into the middle. It should be brown all the way through`;
  const SEASON = `Sprinkle a pinch of salt and some pepper on ${two ? "each one" : "it"}`;
  // Two only fit in the pan if they're no wider than the bun. That makes them thicker, so they take longer.
  // The salt goes on just before each side cooks, because salted mince goes wet and springy when it waits.
  const run = timeline(SEAR, add => {
    add(60, { photo: "pan-mushrooms-1", do: "Mushrooms in", more: "Lay them down away from you, so that the oil can't splash you. Spread them out flat." });
    add(120, { photo: "pan-mushrooms-1", do: "Leave them alone", more: "They only go brown if you don't stir. They let out some water, which is normal." });
    add(120, { photo: "pan-mushrooms-1", heat: FRY, do: "Stir them. Dial down", more: `${capital(TURN_DOWN)}. If there's still water in the pan at the end, press +1 min.` });
    add(75, { photo: "pan-mushrooms-2", do: "Butter and garlic in", more: `Add ${panButter(c)}, the chopped garlic and a big pinch of salt. Keep stirring, until the garlic is golden.` });
    add(40, { photo: "bowl-mushrooms", do: "Mushrooms out", more: "Put them back in their bowl with the bits of garlic, and a plate on top to keep them warm. Leave the butter in the pan." });
    add(60, { photo: "pan-buns", do: people ? "First bun in, cut side down" : "Bun in, cut side down", more: "Lay both halves in the garlic butter. Look underneath after 30 seconds. They should be golden." });
    if (people) add(60, { photo: "pan-buns", do: "Swap in the second bun", more: "Put the first one on a dinner plate. Melt the thin slice of butter in the pan, and lay the second bun in it, cut side down." });
    add(30, { photo: "pan-buns", heat: SEAR, do: "Bun out. Dial to MAX", more: `Put it on ${people ? "the other" : "your dinner"} plate, with the toasted sides up. Then turn the dial all the way up.` });
    add(greens ? 45 : 30, greens ? { photo: "pan-oil", do: "Oil in. " + greens.do, more: "Put a teaspoon of oil in the pan. " + greens.more } : { photo: "pan-oil", do: "A teaspoon of oil in", more: "The pan needs about 2 minutes to get hot again." });
    const spot = { id: "burger", name: "Cook " + the, photo: done, how: [
      "Turn the dial up to MAX, add a teaspoon of oil, and give the pan 2 minutes to get hot again." + (greens ? ` ${greens.do}: ${greens.more.replace("Give", "give")}` : ""),
      `Put a pinch of salt and some pepper on top of ${the}. Lay ${it} in the pan, salty side down, and leave ${it} for ${two ? 4 : 3} minutes. Then salt the ${two ? "tops" : "top"}.`,
      two ? `Flip them, and put the lid on for 2 minutes. Then spoon the mushrooms onto ${later ? "yours" : "them"} and lay cheese on top. Put the lid back on for 1½ more minutes.`
        : "Flip it, spoon the mushrooms onto it and lay the cheese on top. Then put the lid on for 1½ minutes.",
      check + ", with no pink, because mince has germs all through it.",
      PAN_IS_OFF.replace("it", "the pan"),
    ] };
    add(80, { photo: two ? "board-patties" : "board-patty", do: "Salt " + the, more: SEASON + ". By the end of this, the oil should shimmer.", spot });
    add(45, { photo: patties + 0, do: `${two ? "Burgers" : "Burger"} in, salty side down`, more: `Lay ${it} down away from you${two ? ", with a small gap between them" : ""}. Don't press ${it}, because that squeezes the juice out.` });
    add(two ? 125 : 75, { photo: patties + 0, do: `Leave ${it}. Wash your hands`, more: "Wash the board too, with soap, because raw mince carries germs. " + (two ? "The burgers only go brown if you don't move them." : "The burger only goes brown if you don't move it.") });
    add(two ? 60 : 50, { photo: patties + 1, do: two ? "Salt the tops" : "Salt the top", more: SEASON + ", without touching the meat." });
    const flip = `Slide the egg flip underneath and turn ${two ? "them over, one at a time. They" : "it over. It"} should be deep brown, like this.`;
    const melt = "Then put the lid on, so that the cheese melts.", middle = { photo: "pan-lid", do: "Leave the lid on", more: "It keeps the heat in, so that the middle cooks through." };
    if (two) {
      add(40, { flip: true, photo: patties + 2, do: "Flip both. Lid on", more: flip + " Then put the lid on." });
      add(110, host(sideJob(c), middle, "Leave the lid on the burgers."));
      add(90, { photo: done, do: "Mushrooms, cheese, lid on", more: later ? "Lift the lid away from you. Spoon half of the mushrooms onto the thinner burger, and lay cheese over them. The other burger stays plain for now. Lid back on."
        : "Lift the lid away from you. Spoon half of the mushrooms onto each burger, and lay a slice of cheese over them. " + melt });
    } else {
      add(35, { flip: true, photo: patties + 2, do: "Flip it", more: flip });
      add(35, { photo: done, do: "Mushrooms, cheese, lid on", more: "Spoon on as many mushrooms as fit, and lay a slice of cheese over them. " + melt });
      add(50, host(sideJob(c), middle, "Leave the lid on the burger."));
    }
    add(50, { photo: done, do: two ? "Are they done?" : "Is it done?", more: check + ". If it's still pink, put it back and press +1 min." });
    add(15, { photo: done, heat: PAN_OFF, do: "Pan off", more: PAN_IS_OFF });
  });
  const dinner = inOrder(c, {
    title: [{ slot: "burgers" }, "garlic mushrooms", { slot: "spread" }, { slot: "greens" }, { slot: "side" }],
    ask: c.greens === "asparagus" ? [{ photo: "buy-asparagus", do: "What did you get?", more: "Tap this until it matches.", choices: ["stalks"], prompt: "Tap up here when it's right", takes: 1 }] : [],
    chop: [
      mushroomPrep(c),
      burgerSauce(c, twoBuns(c)),
      { id: "ready", photo: boardOf(c, uses.length + people, c.greens === "salad"), do: "Get the rest ready", takes: 6, labels: [[73, 10.5, "Garlic"], [73, 46, "Butter"]], how: [
        people && c.greens === "salad" ? greensPrep(c).replace("2 big", "4 big") : greensPrep(c),
        CHOPPED_GARLIC,
        butterPrep(uses) + (people ? " Cut a thin one too, for the second bun." : "") + (c.greens !== "salad" ? "" : c.spread === "lemon" ? " <b>Lemon:</b> keep the half that you squeezed. It's for the salad too." : " <b>Lemon:</b> cut in half. You need one half."),
        `<b>Next to the pan:</b> ${people ? "2 buns" : "one bun"}, cut in half, the cheese, salt, pepper, a plastic egg flip, a wooden spoon, the pan's lid and ${people ? "2 dinner plates" : "your dinner plate"}.`,
      ].filter(Boolean), wrong: [SPROUTS] },
    ],
    meat: { name: two ? "Make 2 burgers" : "Make the burger", wait: `Make ${the} while you wait.`, id: "patty", photo: two ? "board-patties-0" : "board-patty-0", do: two ? "Make 2 burgers" : "Make the burger", size: [two ? 1.5 : 1, "Thick"], takes: 5, how: [
      clearBoard(c, "garlic and butter"),
      `Roll ${two ? "250 g of mince (half of a 500 g packet) into 2 balls" : "125 g of mince (a quarter of a 500 g packet) into a ball"}. Nothing else goes in.`,
      two ? "Press them flat, 1.5 cm thick and as wide as the bun, so that both fit in the pan. Press a small dip into the middle, so that they don't puff up." : "Press it flat, 1 cm thick and a bit wider than the bun, because it shrinks. Press a small dip into the middle, so that it doesn't puff up.",
      "Wash your hands with soap, because raw mince carries germs.",
      "Put leftover mince in the fridge, and use or freeze it within 2 days.",
    ] },
    next: { name: "Cook the mushrooms", frame: overview("mushrooms", "pan-mushrooms-2", [
      `When the mushrooms go in, this page runs by itself for ${Math.round(run.seconds / 60)} minutes. It beeps when there's something to do.`,
      "The mushrooms brown first, for about 6 minutes. The butter and garlic go in at the end.",
      people ? "The buns toast in the same pan, one after the other." : "The bun toasts in the butter that's left." + (later ? " The second one stays in its packet." : ""),
      `Then the pan goes back up to MAX for ${the}. ${two ? "They get about 4 minutes" : "It gets about 3 minutes"} on each side. The mushrooms and cheese go on near the end.`,
    ]) },
    the: "the mushrooms", run, wrong: [WET_MUSHROOMS, ["Garlic going brown", "Take the mushrooms out straight away. Burnt garlic is bitter."],
      ["Still pink in the middle", `Put ${it} back for another minute with the lid on. Unlike steak, mince has to be cooked all the way through.`],
      ...(two ? [["They don't both fit", "Push them close together. They shrink in the first few minutes."]] : []),
      ["Burger puffing up", "That's fine. Don't press it, because that squeezes the juice out."], BLACK_BUTTER],
    plates: servings({ side: D.on, greens: G.on, main: "on-burger" }, [
      ["main", { id: "plate-build", photo: SPREADS[c.spread].open, do: people ? "Build the burgers" : "Build the burger", how: [
        `Spread ${later ? "half of the burger sauce" : "the burger sauce"} on both halves of ${people ? "each" : "the"} bun.`,
        first.length && `Put ${join(first)} on ${people ? "each bottom half" : "the bottom half"}.`,
        { one: "Put the burger on it, then the top of the bun. The rest of the mushrooms go on the plate.", later: "Put the cheesy burger on it, then the top of the bun.",
          people: "Put a burger on each one, then the tops of the buns.", double: "Put both burgers on it, one on top of the other, then the top of the bun." }[c.burgers],
      ].filter(Boolean) }],
      D.serve && ["side", { id: "plate-side", do: SIDE_NAMES[c.side] + " beside it", how: [D.serve[0], people ? `Share the ${D.word.replace("leftover ", "")} between the 2 plates.` : D.plain ?? D.serve[1]] }],
      G.on && ["greens", greensOn(c, people)],
      later && ["later", { id: "plate-later", photo: "box-burger", do: "One for the fridge", how: [
        "Put the other burger and the rest of the mushrooms in a container.",
        "Cover the rest of the sauce, and put it in the fridge. " + (c.spread === "gherkins" ? "Put the rest of the gherkin slices back in the jar. Both would make the burger soggy." : "On the burger, it would make the bun soggy."),
        "Leave the lid off while you eat, so that the steam gets out.",
        `It keeps for 3 days. When you want it, open this page again and tap <b>${second.name}</b>. The second bun stays in its packet.`,
      ] }],
      ["main", { id: "plate-main", do: "Done", how: ["Press the top down gently, so that it holds together.", LAST_BIT] }],
    ]),
    keep: later && "Put the lid on the container, and put it in the fridge within 2 hours.",
  });
  return later ? { ...dinner, later: second } : dinner;
}

/* ---------- Carbonara ---------- */

// How many plates to make. The sauce doesn't keep, but the fried pork does. So "later" only fries enough for two.
const PLATES = {
  one: { name: "1 plate", word: "Carbonara", means: "100 g of spaghetti", photo: ["plate", "on-carbonara"] },
  small: { name: "Small plate", word: "Small carbonara", means: "Half of everything", photo: ["plate", "on-carbonara-small"] },
  later: { name: "1 now, 1 later", word: "2 carbonaras", means: "The second one is quicker", photo: "box-guanciale" },
  people: { name: "2 people", word: "Carbonara for 2", means: "200 g of spaghetti", photo: ["plate", "on-carbonaras"] },
};
// Half a plate, 1 plate or 2 plates: first of everything, then of the pork. They are places in the lists below.
const platesNow = c => ({ small: 0, one: 1, later: 1, people: 2 }[c.plates]), platesFried = c => c.plates === "later" ? 2 : platesNow(c);

const SLICES = ["half a slice", "1 slice", "2 slices"], WRAP = "Wrap the rest in baking paper, and put it in the fridge. It keeps for ";
// What the shop had. need is for half a plate, 1 plate and 2 plates. seconds are for the four quiet steps at the pan, and thin pieces skip some of them.
// Its photos are board-ID, and pan-ID-0 to pan-ID-2: raw, half done and done.
const PORK = {
  guanciale: {
    name: "Guanciale", word: "guanciale", means: "Cured pork cheek, the real one", photo: "buy-guanciale", done: "bowl-guanciale",
    need: ["25 g", "50 g", "100 g"], seconds: [90, 120, 90, 75],
    cut: n => ["Cut off the hard skin, because it doesn't melt. If the layer of pepper is thick, scrape most of it off.",
      `Cut ${SLICES[n]}, 1 cm thick (${["25 g", "50 g", "100 g"][n]}). Then cut ${n === 2 ? "them" : "it"} into strips 1 cm wide, like short chips.`, WRAP + "2 weeks."],
    item: { id: "guanciale", group: "keeps", name: "Guanciale", buy: "The smallest piece. You need ", photo: "buy-guanciale", or: "Italian delis have it. Most supermarkets don't." }, food: [6, 0, 275],
  },
  pancetta: {
    name: "Pancetta", word: "pancetta", means: "Cured belly, in one piece or diced", photo: "buy-pancetta", done: "bowl-pancetta", oil: true,
    need: ["25 g", "50 g", "100 g"], seconds: [90, 120, 90, 75],
    cut: n => ["Is it diced already? Take " + ["a small handful (25 g)", "a big handful (50 g)", "2 big handfuls (100 g)"][n] + ", and skip the next step.",
      `Cut off any skin. Cut ${SLICES[n]}, 1 cm thick, and then cut ${n === 2 ? "them" : "it"} into strips 1 cm wide, like short chips.`, WRAP + "a week."],
    item: { id: "pancetta", group: "keeps", name: "Pancetta", buy: "1 thick piece, or diced. You need ", photo: "buy-pancetta", or: "Ask the deli counter for a slice that's 1 cm thick." }, food: [9, 0, 205],
  },
  slices: {
    name: "Sliced pancetta", word: "pancetta", means: "Cured belly, in thin slices", photo: "buy-slices", done: "bowl-bacon", oil: true,
    need: ["25 g", "50 g", "100 g"], seconds: [60, 0, 0, 45],
    cut: n => ["Take " + ["a quarter of a 100 g packet", "half of a 100 g packet", "a 100 g packet"][n] + ", with the slices on top of each other.",
      "Cut through the whole stack, into strips 1 cm wide. Pull the strips apart.", ...(n === 2 ? [] : ["Close the packet and put it in the fridge. Use the rest within a few days."])],
    item: { id: "slices", group: "fresh", name: "Sliced pancetta", buy: "1 packet (100 g). You need ", photo: "buy-slices", or: "It isn't smoked, so it's closer to guanciale than bacon is." }, food: [9, 0, 205],
  },
  bacon: {
    name: "Streaky bacon", word: "bacon", means: "Smoked, so it tastes different", photo: "buy-bacon", done: "bowl-bacon", oil: true,
    need: ["1 rasher", "2 rashers", "4 rashers"], seconds: [75, 75, 60, 45],
    cut: n => [`Take ${["1 long rasher (25 g)", "2 long rashers (50 g)", "4 long rashers (100 g)"][n]}. If there's a hard skin along the edge, cut it off.`, "Cut across the rashers, into strips 1 cm wide.",
      "Close the packet and put it in the fridge. Use the rest within a few days."],
    item: { id: "bacon", group: "fresh", name: "Streaky bacon", buy: "Smallest packet. You need ", photo: "buy-bacon", or: "Get the thickest rashers, with the most fat." }, food: [8, 0, 180],
  },
};
const BLOCK = "Get a block and grate it yourself. Cheese that's sold grated doesn't melt as smoothly.";
const CHEESES = {
  pecorino: { name: "Pecorino Romano", word: "pecorino", means: "Sheep's cheese, as in Rome", photo: "buy-pecorino", grated: "bowl-pecorino",
    item: { id: "pecorino", group: "keeps", name: "Pecorino Romano", buy: "1 small block", photo: "buy-pecorino", or: BLOCK }, food: [6, 0, 100] },
  parmesan: { name: "Parmesan", word: "parmesan", means: "Milder, and easier to find", photo: "buy-parmesan-block", grated: "bowl-parmesan",
    item: { id: "parmesan-block", group: "keeps", name: "Parmesan", buy: "1 small block", photo: "buy-parmesan-block", or: BLOCK }, food: [9, 0, 110] },
};
const YOLKS = [1, 2, 4], SPAGHETTI = ["50 g", "100 g", "200 g"], IN_SAUCE = [1, 2, 4], ON_TOP = [1, 1, 2];
const POT_FILL = ["6 mugs of cold water (1.5 litres) and 1 teaspoon of salt", "6 mugs of cold water (1.5 litres) and 1 teaspoon of salt", "8 mugs of cold water (2 litres) and 1½ teaspoons of salt"];
const spoonfuls = count => count + " big spoonful" + (count === 1 ? "" : "s");

// The pork comes first and the pot second, because the two cookers aren't used at the same time. The pan waits with the fat in it.
// The pan is warmed at MIN (50 to 70°C) and then turned off before the eggs go in, because yolks get thick at about 65°C and scramble at 70°C.
function carbonaraPlan(c) {
  const n = platesNow(c), fry = platesFried(c), later = c.plates === "later", people = c.plates === "people", salad = c.greens === "salad";
  const pork = PORK[c.pork], { word } = pork, cheese = CHEESES[c.cheese], G = GREENS[c.greens], greens = greensJob(c), prep = greensPrep(c), pan = state => `pan-${c.pork}-${state}`;
  const yolks = YOLKS[n] + " egg yolk" + (n ? "s" : ""), HOT_WATER = "hot water from the pot";
  const run = timeline(FRY, add => {
    add(210, { photo: "pot-water", do: "Fill the pot", more: `Put ${POT_FILL[n]} in it. Leave it off for now. There's nothing to do at the pan while it heats up.` });
    [
      [pan(1), "Stir it", "Use a wooden or plastic spoon. The fat turns glassy and starts to melt. Spread the pieces out flat again."],
      [pan(1), "Leave it alone", "It fries in its own melted fat. If it spits a lot, turn the dial down to MED."],
      [pan(1), "Turn the pieces over", "Stir them around, so that another side of each piece gets brown."],
      [pan(2), "Stir now and then", "It turns golden quickly from here. Don't let it go dark, because that tastes bitter."],
    ].forEach(([photo, what, more], i) => pork.seconds[i] && add(pork.seconds[i] + (fry === 2 ? 15 : 0), { photo, do: what, more }));
    add(45, { photo: pan(2), do: "Golden and crisp?", more: "It should look like this: crisp outside, and still a bit soft inside. If it's pale, press +1 min." });
    add(45, { photo: pork.done, heat: PAN_OFF, again: { photo: pan(2), heat: FRY }, do: capital(word) + " out. Pan off", more: "Lift it into a small bowl with the spoon. Turn the pan off at the wall. Leave the fat in the pan, because it goes in the sauce." });
  });
  const full = G.on ? ["on-carbonara-side", G.on] : [c.plates === "small" ? "on-carbonara-small" : "on-carbonara"], EAT = "Eat it straight away, because the sauce gets thick as it cools.";
  const frames = [
    { photo: "buy-spaghetti", do: "What did you get?", more: "The back of the spaghetti packet says how many minutes it takes. Tap until this matches.", choices: ["packet", ...(c.greens === "asparagus" ? ["stalks"] : [])], prompt: "Tap up here when it's right", takes: 1 },
    ...(prep ? [{ id: "greens", photo: G.bowl ?? ["board-empty", G.board, salad && "b-lemon"].filter(Boolean), do: "Get the greens ready", takes: G.frozen ? 1 : 4, spot: "Get the greens ready",
      how: [prep, salad ? "<b>Lemon:</b> cut in half. You need one half." : "Don't heat it yet. You do that near the end.".replace("it", G.it)] }] : []),
    { id: "cut", photo: "board-" + c.pork, do: "Cut the " + word, size: [1, "Strip"], takes: 4, spot: "Cut the " + word, how: [...pork.cut(fry), "Put the board and knife in the sink. " + WASH] },
    { id: "pan", photo: pan(0), do: "Into the cold pan", ahead: true, takes: 1, spot: { id: "fry", photo: pan(2), name: "Fry the " + word }, how: [
      "Put the empty pan on the bench, with room for the pot next to it. Don't turn it on yet.",
      `Spread the pieces out in the pan. ${pork.oil ? "Add 1 teaspoon of oil." : "Don't add oil, because they fry in their own fat."}`,
    ] },
    { id: "on", photo: pan(0), do: "Turn the pan on", heat: FRY, prompt: "Tap when it's on", takes: 1, how: [
      "Turn on the kitchen fan, or open a window.",
      "Plug the pan in, turn it on at the wall, and turn its dial to halfway between MED and MAX.",
      `It takes about ${Math.round(run.seconds / 60)} minutes, with a stir now and then. This page runs by itself, and beeps when there's something to do.`,
    ], wrong: [NO_POWER("pan")] },
    { run, do: "At the pan", wrong: [["Spitting a lot", "Turn the dial down to MED, and stand back."], ["Going dark", "Take it out straight away. It tastes bitter when it's too dark."], ["Still pale", "Press +1 min. Spread the pieces out, so that each one touches the pan."], SMOKING, FIRE] },
    ...(later ? [{ id: "half", photo: "box-guanciale", do: "Keep half for next time", takes: 1, how: [
      `Put half of the ${word} in a bowl or a glass container. Don't use plastic, because the fat is still hot.`,
      "Spoon half of the melted fat over it. The other half stays in the pan.",
      "Leave it open until it has cooled down. It goes in the fridge after dinner.",
    ] }] : []),
    { id: "water", photo: "pot-water", do: "Turn the pot on", heat: BOIL, prompt: "Tap when it's on", takes: 1, spot: "Boil the water", how: [
      "Stand the pot next to the pan. Leave the wire basket out, because spaghetti pokes through it.",
      `It should have ${POT_FILL[n]} in it. The cheese and the ${word} are salty too, so don't add more.`,
      "Plug it in, and turn it on at the wall. Turn its dial until the 6 is next to the light. Rest the lid on top.",
      `It boils in about ${people ? 10 : 8} minutes. This page counts them.`,
    ], onLeave: { id: "water", minutes: people ? 10 : 8, photo: "pot-water", rings: true }, wrong: [NO_POWER("pot")] },
    { id: "grate", photo: cheese.grated, do: "Grate the " + cheese.word, takes: 4, spot: { id: "mix", photo: "bowl-paste", name: "Mix the eggs and cheese" }, how: [
      "Hold the grater over a plate. Rub the cheese up and down on the smallest holes, so that it comes off like snow.",
      `Stop when you have ${spoonfuls(IN_SAUCE[n] + ON_TOP[n])} (${["15 g", "25 g", "50 g"][n]}): ${IN_SAUCE[n]} for the sauce, and ${ON_TOP[n]} for the top.`,
      "Don't grate the hard rind. Wrap the rest of the block in baking paper, and put it in the fridge.",
    ], wrong: [["No small holes", "Use the big ones. Then chop the cheese on the board until it's fine, so that it melts."]] },
    { id: "eggs", photo: "eggs-split", do: n ? "Take out the yolks" : "Take out the yolk", takes: 3, how: [
      `Take ${YOLKS[n]} egg${n ? "s" : ""}, without any cracks. You only need the yellow yolk${n ? "s" : ""}.`,
      "Tap an egg on the bench until it cracks. Hold it over a small bowl, and pull the shell apart with your thumbs.",
      "Lift the yolk out with a spoon, and let the clear white run off. Put the yolk in another bowl. It's fine if it breaks, or if a little white stays on it.",
      ...(n ? ["Do the same with the " + ["other one", "others"][n - 1] + "."] : []),
      `Cover the white${n ? "s" : ""}, and put ${n ? "them" : "it"} in the fridge for scrambled eggs. Wash your hands with soap.`,
    ] },
    { id: "paste", photo: "bowl-paste", do: "Mix the sauce", takes: 2, how: [
      `Add ${spoonfuls(IN_SAUCE[n])} of the cheese to the yolk${n ? "s" : ""}, and grind in ${["a good pinch", "¼ teaspoon", "½ teaspoon"][n]} of pepper. That's about ${[5, 10, 20][n]} turns.`,
      "Stir with a fork until it's a thick paste, like this. Nothing else goes in: no cream, and no salt.",
      "Put the bowl next to the pan, with the tongs and a big spoon.",
    ] },
    { waits: "water", photo: "pot-water", do: "Nothing to do", more: "The water is getting hot.", prompt: "It rings when it should be boiling" },
    { id: "pasta", photo: "pot-spaghetti-0", do: "Spaghetti in", heat: PASTA, size: [[1.5, 2.1, 3][n], "Bunch"], prompt: "Tap when it's all under water", uses: "water", takes: 2, spot: "Cook the spaghetti", how: [
      "Take the lid off, away from you. Big bubbles should be bursting all over the top. If they aren't, wait a few more minutes.",
      `Hold a bunch of spaghetti that's as thick as this line (${SPAGHETTI[n]}, or ${["a tenth", "a fifth", "two fifths"][n]} of a 500 g packet). Stand it in the water. Don't break it.`,
      "After a minute it bends. Push it under with a wooden spoon, and stir so that it doesn't stick together.",
      "Turn the dial down to 4, and leave the lid off.",
    ], onLeave: { id: "pasta", minutes: c.packet - 3, photo: "pot-spaghetti", rings: true }, wrong: [["Foam climbing up", "Stir it, and turn the dial down to 3."], ["Hardly any bubbles", "Turn the dial up to 5."]] },
    { waits: "pasta", photo: "pot-spaghetti", do: "Spaghetti is cooking", ahead: true, video: true, prompt: "It rings when it's almost done", how: [
      "Stir it now and then. Read the last steps now, because they go quickly.",
      `With 2 minutes left, stir ${spoonfuls(n === 2 ? 2 : 1)} of the ${HOT_WATER} into the egg mix, so that it gets runny.`,
      `Put ${n === 2 ? "2 more spoonfuls" : "another spoonful"} in the fat in the pan.`,
    ] },
    { id: "bite", photo: "pot-spaghetti", do: "Almost soft?", prompt: "Tap if it's almost soft", uses: "pasta", heat: POT_OFF, takes: 2, spot: { id: "toss", photo: "pan-carbonara", name: "Mix it all in the pan" }, how: [
      "Lift out one strand with a fork, let it cool, and bite it. It should still be a bit firm in the middle, because it gets softer in the pan.",
      "Turn the pot off at the wall. Leave the water in it, because you may need a bit more for the sauce.",
      ...(greens ? [`Put the covered bowl of ${G.word} in the microwave for ${press(G.wave(c))}.`] : []),
    ], notYet: { name: "Still hard", id: "pasta", minutes: 1, photo: "pot-spaghetti", rings: true } },
    { id: "warm", photo: "pan-spaghetti", do: "Pan to MIN. Spaghetti in", heat: WARM, takes: 2, how: [
      "Turn the pan on again, with its dial on MIN. It only needs to get warm.",
      "Lift the spaghetti out of the pot with the tongs. Let it drip for a moment, and put it in the pan.",
      "Turn it over in the fat for a minute, until it's shiny all over.",
    ] },
    { id: "sauce", photo: "pan-carbonara", do: "Pan off. Eggs in. Keep stirring", heat: PAN_OFF, takes: 2, how: [
      "Turn the pan off at the wall first. The heat in the spaghetti is enough for the eggs.",
      "Pour the egg mix over the spaghetti, and turn it over with the tongs straight away. Keep going for 1 to 2 minutes, until the sauce is creamy, like this.",
      "Is it still runny after 2 minutes? Turn the pan to MIN, and keep stirring until it's creamy. Then turn it off again.",
      `If it gets thick or sticky, stir in another spoonful of the ${HOT_WATER}.`,
    ], wrong: [["Too runny", "Turn the pan to MIN for a minute, and keep stirring. Then turn it off. If it's still runny, stir in another spoonful of cheese."], ["Too thick, or lumpy cheese", "Stir in a spoonful of the hot water. Do it again until it's creamy."],
      ["Bits of scrambled egg", "It got too hot. Make sure that the pan is off, and stir in a spoonful of the hot water. It's still good to eat."]] },
    ...servings({ main: full[0], greens: G.on }, [
      ["main", { id: "plate-main", do: people ? "Onto the plates" : "Onto the plate", how: [
        `Stir in the ${word}, but keep a few pieces for the top.`,
        people ? "Share the spaghetti between 2 plates with the tongs. Scrape the rest of the sauce over it." : "Lift the spaghetti onto your plate with the tongs, and twist it into a nest. Scrape the rest of the sauce over it.",
        `Put the last pieces, the rest of the ${cheese.word} and some more pepper on top.`,
        ...(G.on ? [] : [EAT]),
      ] }],
      G.on && ["greens", { ...greensOn(c, people), how: [...greensOn(c, people).how, EAT] }],
    ]),
    afterDinner(later ? `Cover the ${word} that you kept, and put it in the fridge. It keeps for 4 days. For the second plate, open this page again and tap <b>Make the second plate</b>.`
      : "Put any leftovers in the fridge within 2 hours, and eat them the next day. To heat them, open this page again and tap <b>Heat the leftovers</b>.", true),
  ];
  return { ...schedule([{ slot: "plates" }, { slot: "pork" }, { slot: "cheese" }, { slot: "greens" }], frames), later: later ? {
    id: "later", photo: "box-guanciale", name: "Make the second plate", how: [
      `It's the same dinner without the frying, so it takes about 25 minutes. You need ${SPAGHETTI[1]} of spaghetti, 2 more eggs, ${cheese.word} and pepper.`,
      `Boil ${POT_FILL[1]} in the pot. While you wait, mix 2 yolks, 2 big spoonfuls of grated ${cheese.word} and the pepper. Then cook the spaghetti.`,
      `When the spaghetti is almost soft, stir a big spoonful of its hot water into the egg mix. Cover the ${word} with paper towel, and microwave it for 30 seconds (press +30s once), until its fat has melted.`,
      "Turn the pot off, and the pan to MIN. Put the melted fat in the pan with another big spoonful of the water, and turn the spaghetti in it for a minute.",
      `Turn the pan off, and stir in the egg mix until it's creamy. Then stir in the ${word}, and put some more ${cheese.word} and pepper on top.`,
    ],
  } : leftovers(plate(...full), [
    "Stir in 2 tablespoons of water. Cover it with a microwave cover or some paper towel.",
    "Microwave it on full power for 30 seconds (press +30s once), and stir it. Do that 2 or 3 more times, until it's steaming hot.",
    "The eggs set and go a bit grainy. That's normal, and it still tastes good. It's much better fresh, though.",
  ]) };
}

/* ---------- Spam musubi ---------- */

// A meal is 2 of them, and a tin makes 8. The ones for later get their nori after they're heated, because it goes soft in the fridge.
const MUSUBI = {
  batch: { name: "4 meals", word: "8 Spam musubi", means: "A whole tin. Half of them go in the freezer", photo: "plate-wrapped-6", meals: 4 },
  later: { name: "2 meals", word: "4 Spam musubi", means: "Half a tin. 2 of them go in the fridge", photo: "plate-wrapped", meals: 2 },
  people: { name: "2 people", word: "4 Spam musubi", means: "2 each, from half a tin", photo: ["plate", "on-musubis"], meals: 2 },
};
// The yolks to choose from: their layer on the plate, and the minutes in boiling water for a large egg from the fridge
const YOLK = [["runny", 6], ["soft", 8], ["hard", 10]];

// The pot, the microwave and the pan come one after another, so that the rice and the Spam are both warm when they're put together.
// The rice soaks while the eggs cook. The ones for later are shaped first, so that the ones to eat now are warm and their nori is crisp.
function musubiPlan(c) {
  const batch = c.musubi === "batch", people = c.musubi === "people", [yolk, minutes] = YOLK[c.yolk], G = GREENS[c.greens], greens = greensJob(c), prep = greensPrep(c), salad = c.greens === "salad";
  const eggs = `on-eggs-${yolk}${G.on ? "-side" : ""}`, EAT = "Pick the musubi up with your hands to eat them.", [open, covered] = batch ? [15, 5] : [9, 4];
  // Only 4 slices fit in the pan. A whole tin is browned in two lots before any glaze goes in, because sugar that's left in the pan would burn.
  const run = timeline(FRY, add => {
    const brown = (slicesIn, meanwhile) => {
      add(45, { photo: "pan-spam-0", ...slicesIn });
      add(135, { photo: "pan-spam-0", do: "Leave it alone", more: "It goes brown and crisp where it touches the pan. If it spits a lot, turn the dial down to MED." });
      add(45, { flip: true, photo: "pan-spam-1", do: "Flip the slices", more: "Turn them over one at a time with the egg flip. They should be brown and crisp, like this. If they're still pink, press +1 min.", again: { photo: "pan-spam-0" } });
      add(100, { photo: "pan-spam-1", do: "Leave it alone again", more: "Now the other side goes brown. " + meanwhile });
    };
    const glaze = (seconds, glazeIn) => {
      add(seconds, { photo: "pan-spam-2", ...glazeIn });
      add(60, { photo: "pan-spam-3", do: "Keep turning the slices", more: "Turn them over and over in the glaze. In about a minute it gets sticky and coats them, like this." });
      add(30, { photo: "pan-spam-3", again: { photo: "pan-spam-2", heat: LOW }, do: "Is it like syrup?", more: "The glaze should stick to the slices and hardly run any more. If it's still thin, press +1 min." });
    };
    const STIR = "Stir the glaze once more, because the sugar sinks to the bottom.";
    if (batch) {
      brown({ do: "4 slices in", more: "Lay 4 of the slices down away from you, with a gap between them. The others wait on their plate." }, "Get a clean plate ready for these 4.");
      brown({ photo: "plate-spam-brown", do: "Swap them for the other 4", more: "Put the brown slices on the clean plate, like this. Then lay the other 4 in the pan, with a gap between them." }, STIR);
    } else brown({ do: "Spam in", more: "Lay the 4 slices down away from you, with a gap between them." }, STIR);
    add(35, { photo: "pan-spam-1", heat: LOW, do: "Turn the dial down to MED", more: "Sugar burns in a pan that's too hot. Have the glaze in your hand for the next step." });
    if (batch) {
      glaze(30, { do: "Pour half of the glaze in", more: "Pour it in between the slices, and keep the other half for the next 4. It bubbles up straight away, like this." });
      glaze(50, { do: "Swap them. Rest of the glaze in", more: "Put the shiny slices on the empty plate. Lay the other 4 in the pan, and pour the rest of the glaze in straight away." });
    } else glaze(30, { do: "Pour the glaze in", more: "Pour all of it in between the slices. It bubbles up straight away, like this." });
    add(15, { photo: "pan-spam-3", heat: PAN_OFF, do: "Pan off", more: PAN_IS_OFF });
    add(40, batch ? { photo: "plate-spam-8", do: "Spam out", more: "Put it on the plate with the others. Scrape the glaze over all 8 with the wooden spoon." }
      : { photo: "plate-spam", do: "Spam out", more: "Put it back on its plate, which is fine because it was cooked already. Scrape the glaze over it with the wooden spoon." });
  });
  const frames = [
    { photo: ["plate", `on-eggs-${yolk}-big`], do: c.greens === "asparagus" ? "Your eggs and asparagus" : "How do you like your eggs?", more: c.greens === "asparagus" ? "Tap these until they're right." : "Tap this until the photo looks right.",
      choices: ["yolk", ...(c.greens === "asparagus" ? ["stalks"] : [])], prompt: "Tap up here when it's right", takes: 1 },
    { id: "water", photo: "pot-water", do: "Water on for the eggs", heat: BOIL, prompt: "Tap when it's on", takes: 2, spot: "Water on for the eggs", how: [
      "Put the pot on the bench, and add 8 mugs of cold water (2 litres). Leave the wire basket out for now.",
      "Plug the pot in, and turn it on at the wall. Turn its dial until the 6 is next to the light. Rest the lid on top.",
      "It boils in about 10 minutes. This page counts them.",
    ], onLeave: { id: "water", minutes: 10, photo: "pot-water", rings: true }, wrong: [NO_POWER("pot")] },
    { id: "rinse", photo: "bowl-rice-rinse", do: "Rinse the rice", takes: 4, spot: "Rinse the rice", how: [
      batch ? "Put 2 mugs of rice (400 g) in the biggest bowl you have that can go in the microwave." : "Put 1 mug of rice (200 g) in a big bowl that can go in the microwave.",
      "Cover it with cold tap water, and stir it with your hand. The water goes white.",
      "Pour the water off slowly, with your hand in front of the rice. Do all of that 3 times.",
      `The last time, pour off as much as you can. Then add ${batch ? "3" : "1½"} mugs of cold water, with the same mug.`,
      "It should be less than half full, because it bubbles up later. Leave it on the bench to soak until the eggs are done.",
    ], wrong: [["The bowl is fuller than that", batch ? "It would boil over. Move half of the rice and water to another bowl, and cook them one after the other: 9 minutes, then 4 with a plate on." : "Use a bigger one, so that it doesn't boil over."], ["The water is still cloudy", "That's fine after 3 times. It only has to be clearer than the first time."]] },
    { id: "slice", photo: batch ? "board-spam-8" : "board-spam", do: "Slice the Spam", size: [1, "Slice"], takes: 5, spot: "Slice the Spam", how: [
      "Pull the ring, and take the lid off the tin. Its edges are sharp.",
      "Run a table knife around the meat. Then shake the block out of the tin, onto the board.",
      "Lay the block on its biggest side. Every slice should have the shape of the tin, like in the photo.",
      batch ? "Cut the block in half. Cut both halves in half again, and then every piece once more. That makes 8 slices, about 1 cm thick."
        : "Cut the block in half. Cut one half in half again, and then both pieces once more. That makes 4 slices, 1 cm thick.",
      batch ? "Put the slices on a plate. Wipe the board dry, and keep the tin." : "Put the slices on a plate, and the other half in a container in the fridge. Wipe the board dry. Keep the tin.",
    ], wrong: [["The block is stuck", "Hold the closed end of the tin under hot water for a minute, and shake it again."], ["Uneven slices", "That's fine. The thin ones just get crisper."]] },
    { waits: "water", photo: "pot-water", do: "Nothing to do", more: "The water is getting hot.", prompt: "It rings when it should be boiling" },
    { id: "eggs", photo: "basket-eggs", do: "Eggs in", heat: PASTA, prompt: "Tap when they're in", uses: "water", takes: 2, spot: "Boil the eggs", how: [
      "Take the lid off, away from you. Big bubbles should be bursting all over the top. If they aren't, wait a few more minutes.",
      "Pull the handle of the wire basket out until it clicks. Put 4 eggs in it, straight from the fridge.",
      "Lower the basket in slowly by its handle, so that the eggs don't crack.",
      `Turn the dial down to 4, and put the lid back on. A ${yolk} yolk takes ${minutes} minutes.`,
    ], onLeave: { id: "eggs", minutes, photo: "basket-eggs", rings: true }, wrong: [["An egg cracked", "Leave it in. A bit of the white comes out, and the rest is fine to eat."],
      ["They stick out of the water", "That's fine with the lid on, because the steam cooks them too."], ["Hardly any bubbles", "Turn the dial up to 5."]] },
    { id: "ready", photo: "board-glaze", do: "Mix the glaze, line the tin", takes: 3, spot: "Mix the glaze, line the tin", labels: [[29, 25, "Glaze"], [70, 17, "Tin"]], how: [
      `<b>Glaze:</b> stir ${batch ? "4 big spoonfuls of soy sauce and 3" : "2 big spoonfuls of soy sauce and 1½"} of brown sugar in a small bowl.`,
      "<b>Tin:</b> wash it and dry it. You shape the rice in it, so line it with a long piece of cling wrap that hangs over the sides.",
      "<b>Next to the pan:</b> the plate of Spam, the glaze, a plastic egg flip and a wooden spoon.",
    ] },
    ...(prep && !G.frozen ? [{ id: "greens", photo: ["board-empty", G.board, salad && "b-lemon"].filter(Boolean), do: "Get the greens ready", takes: 4,
      how: ["Move the glaze and the tin off the board.", prep, salad ? "<b>Lemon:</b> cut in half. You need one half. Put it in a bowl with the leaves." : `Don't heat ${G.it} yet. You do that near the end.`] }] : []),
    { waits: "eggs", photo: "basket-eggs", do: "The eggs are cooking", more: "Fill a big bowl with cold tap water for them. Then there's nothing to do.", video: true, prompt: "It rings when they're done" },
    { id: "cool", photo: "bowl-eggs", do: "Eggs into cold water", heat: POT_OFF, prompt: "Tap when they're in it", uses: "eggs", takes: 2, how: [
      "Turn the pot off at the wall. Take the lid off, away from you.",
      "Lift the basket out slowly by its handle, and hook it on the rim. The water runs out by itself.",
      "Move the eggs to a big bowl of cold tap water with a spoon. That stops them from cooking.",
    ] },
    { id: "rice", photo: "bowl-rice-water", do: "Rice in the microwave", prompt: "Tap when it's running", takes: 1, spot: { id: "cook-rice", photo: "bowl-rice-holes", name: "Cook the rice", frames: ["rice", "cover"] }, how: [
      "Put the bowl of rice in the microwave, with its water. Don't cover it.",
      `On full power, give it ${press(open)}.`,
    ], onLeave: { id: "rice", minutes: open, photo: "bowl-rice-water", rings: true } },
    { id: "nori", photo: batch || people ? "board-sprinkle-4" : "board-sprinkle", do: "Nori and sprinkle", takes: 3, spot: { id: "peel", photo: "board-sprinkle", name: people ? "Mix the sprinkle, peel the eggs" : "Mix the sprinkle, peel 2 eggs" }, labels: [[26, 12, "Nori"], [69, 26, "Sprinkle"]], how: [
      `<b>Nori:</b> with dry hands, fold ${batch || people ? "2 sheets" : "1 sheet"} in three, like a letter, and cut along the folds.`,
      `<b>Sprinkle:</b> crumble ${batch ? 2 : 1} of the strips into a small bowl, until the bits are as small as grains of rice. Scissors work too.`,
      `Stir in ${batch ? "2 big spoonfuls of roasted sesame seeds, and 2 big pinches each of salt and sugar" : "1 big spoonful of roasted sesame seeds, a big pinch of salt and a big pinch of sugar"}.`,
      `${batch ? "The other 4 strips are for today's 2 musubi and tomorrow's 2" : people ? "The other 5 strips go around the musubi, and 1 of them is a spare" : "The other 2 strips go around the musubi"}. Put them back in the packet for now, so that they stay dry.`,
    ], wrong: [["You have a jar of furikake", "Use that, and skip the mixing. It's the same kind of sprinkle, ready-made."], ["No sesame seeds", "Leave the sprinkle out. Most recipes call it optional."]] },
    { id: "peel", photo: "board-eggs", do: people ? "Peel the eggs" : "Peel 2 eggs", takes: people ? 5 : 4, how: [
      "Feel the water that the eggs are in. If it's warm, change it, and wait another minute.",
      "Tap the fat end of an egg on the bench, and roll it until the shell is cracked all over.",
      "Hold it under the water, and peel it from the fat end. The water helps the shell to come off.",
      people ? "Put 2 on each dinner plate." : "Put the 2 peeled eggs on your dinner plate. Put the other 2 in the fridge in their shells, for tomorrow.",
    ], wrong: [["The white comes off too", "Very fresh eggs do that. Go slowly, under the water. They taste just as good."]] },
    { id: "heat", photo: "pan-clean", do: "Turn the pan on", heat: FRY, prompt: "Tap when it's on", takes: 1, how: [
      "Turn on the kitchen fan, or open a window.",
      "Put the empty pan on the bench, away from the wall. Plug it in, turn it on, and turn its dial to halfway between MED and MAX.",
      "Don't put any oil in, because Spam has enough fat of its own. The pan takes about 5 minutes to get hot.",
    ], onLeave: { id: "pan", minutes: 5, photo: "pan-clean" }, wrong: [LIGHT_OFF, NO_POWER("pan")] },
    { waits: "rice", photo: "bowl-rice-water", do: "Nothing to do", more: "The rice is cooking, and the pan is getting hot.", ahead: true, prompt: "It rings when it's time to look" },
    { id: "cover", photo: "bowl-rice-holes", do: "Is the water gone?", prompt: "Tap when it's running again", uses: "rice", takes: 1, how: [
      "Look into the bowl. The water on top should be gone, with small holes in the rice, like this. If it's still wet, give it 1 more minute (press +30s twice).",
      "Leave the bowl in there, because it's very hot. Put a plate on top of it.",
      `Give it another ${press(covered)}. Then leave it where it is, with the plate on. The rice gets soft in its own steam.`,
    ], notYet: { name: "Still wet", id: "rice", minutes: 1, photo: "bowl-rice-water", rings: true } },
    PAN_WAIT,
    { id: "spam", photo: "pan-spam-3", do: "What happens at the pan", ahead: true, heat: FRY, prompt: "Tap, then put the Spam in", uses: "pan", takes: 1, spot: { id: "fry", photo: "pan-spam-3", name: "Fry the Spam", frames: ["heat", "spam"] }, how: [
      `When the Spam goes in, this page runs by itself for ${Math.round(run.seconds / 60)} minutes. It beeps when there's something to do.`,
      ...(batch ? ["Only 4 slices fit at a time. Each lot gets 3 minutes on each side.", "Then the dial goes down, and each lot gets half of the glaze for a minute or two."]
        : ["The slices get about 3 minutes on each side. Then the glaze goes in, and it gets sticky in a minute or two."]),
      "Did you get Spam Lite? Spread a teaspoon of oil in the pan first.",
    ] },
    { run, do: "At the pan", wrong: [["Still pale", "Press +1 min. Each slice should lie flat on the pan."], ["Spitting a lot", "Turn the dial down to MED, and stand back."],
      ["Glaze going black", "Turn the pan off at the wall, and take the Spam out straight away. Burnt sugar is bitter."], SMOKING, FIRE] },
    { id: "press", photo: "board-tin", do: "Press rice into the tin", takes: 3, spot: { id: "shape", photo: "board-wrap-2", name: "Shape the musubi" }, size: [2.5, "High"], how: [
      "Take the rice out of the microwave with a towel, because the bowl is hot. Lift the plate off, away from you.",
      `Stir the rice once. Then cut it into ${batch ? 8 : 4} equal parts with the spoon, like a cake.`,
      "Stand the lined tin on the board. Put 1 part in, and press it flat and firm with the back of a wet spoon, about 2.5 cm high.",
      "Lift the block of rice out by the cling wrap, and put it on the board.",
    ], wrong: [["The rice falls apart", "Press it harder, while it's still warm. If it looks dry, sprinkle a few drops of water on it."]] },
    ...(people ? [] : [{ id: "save", photo: batch ? "plate-wrapped-6" : "plate-wrapped-2", do: batch ? "Wrap 6 for later" : "Wrap 2 for tomorrow", takes: batch ? 9 : 3, how: [
      "Scatter a teaspoon of the sprinkle over the rice, and lay a slice of Spam on top. Leave the nori off, because it goes soft in the fridge.",
      "Fold the cling wrap tightly around it all, and put it on a plate to cool down.",
      `Line the tin with a new piece of cling wrap, and make ${batch ? 5 : 1} more in the same way. The last 2 parts of the rice are for now.`,
      greens && !G.frozen && `Then put the covered bowl of ${G.word} in the microwave, and give it ${press(G.wave(c))}.`,
    ].filter(Boolean) }, ...(G.frozen ? [fromFreezer(c, "the plate from the rice", `The ${G.word} cook while you make yours.`)] : [])]),
    { id: "wrap", photo: "board-wrap-1", do: "Rice and Spam on the nori", takes: people ? 1 : 2, how: [
      ...(people ? [] : ["Now make your own. Press another part of the rice into the lined tin, and lift it out."]),
      "With dry hands, take a strip of nori out of the packet. Lay it on a dry part of the board, with its shiny side down.",
      "Put the rice across the middle of it, without the cling wrap.",
      "Scatter a teaspoon of the sprinkle over the rice, and lay a slice of Spam on top.",
    ] },
    { id: "fold", photo: "board-wrap-2", do: "Wrap it tightly", takes: people ? 1 : 3, how: [
      "Pull one end of the nori up over the Spam, and then the other end over that, as tight as you can.",
      "Put a drop of water under the last end, and press it down. It sticks by itself.",
      people ? "Put it on a dinner plate." : "Put it on your dinner plate, and make one more in the same way.",
    ], wrong: [["The nori tore", "Use another strip, and pull a little less."], ["It doesn't stick", "Use another drop of water, and hold it down for a few seconds."]] },
    ...(people ? [...(G.frozen ? [fromFreezer(c, "the plate from the rice", `The ${G.word} cook while you make the others.`)] : []),
      { id: "rest", photo: ["plate", "on-musubis"], do: "Make the other 3", takes: 4, how: [greens && !G.frozen && `Put the covered bowl of ${G.word} in the microwave, and give it ${press(G.wave(c))}.`,
        "Make the other 3 in the same way: rice in the tin, onto the nori, sprinkle, Spam, and wrap. You can use the same piece of cling wrap for all of them.",
        "Put 2 on each dinner plate.",
      ].filter(Boolean) }] : []),
    ...servings({ main: "on-musubi", eggs, greens: G.on }, [
      ["eggs", { id: "plate-eggs", photo: plate("on-musubi", eggs), do: "Eggs beside them", how: [
        people ? "Cut the eggs in half the long way, and put 4 halves on each plate." : "Cut the 2 peeled eggs in half the long way, and put them next to the musubi.",
        "Scatter the rest of the sprinkle over the eggs, instead of salt.",
        ...(G.on ? [] : [EAT]),
      ] }],
      G.on && ["greens", { ...greensOn(c, people), photo: plate("on-musubi", eggs, G.on), how: [...greensOn(c, people).how, EAT] }],
    ]),
    afterDinner(people ? "Put any leftovers in the fridge within 2 hours, and eat them the next day. To heat them, open this page again and tap <b>Heat the leftovers</b>."
      : batch ? "Within 2 hours, put 2 of the wrapped musubi in the fridge for tomorrow. Put the other 4 in the freezer, in a bag or a container. They keep for a month. To heat them, open this page again and tap <b>Heat 2 more</b>."
      : "Put tomorrow's 2 in the fridge within 2 hours, and eat them tomorrow, because the rice gets hard after that. To heat them, open this page again and tap <b>Heat the other 2</b>.", true),
  ];
  const WET_TOWEL = "lay a piece of wet paper towel over them, so that the rice doesn't dry out", HOT = "They should be steaming hot in the middle. If they aren't, give them another 30 seconds.";
  return { ...schedule([{ slot: "musubi" }, "boiled eggs", { slot: "greens" }], frames), later: people ? leftovers(["plate", "on-musubis"], [
    `Put the musubi on a plate, and ${WET_TOWEL}.`,
    `Microwave them on full power: ${press(1)} for 1, or ${press(2)} for 2. ${HOT}`,
    "The nori goes soft, which is normal. To get it crisp, pull it off before you heat them, and wrap a fresh strip around the hot musubi.",
    "Eat the eggs cold. Never microwave them, because they burst.",
  ]) : { id: "later", photo: "plate-wrapped", name: batch ? "Heat 2 more" : "Heat the other 2", how: [
    batch && "Are they in the freezer? Move 2 of them to the fridge the night before.",
    freshGreens(c),
    `Take the cling wrap off. Put both musubi on a plate, and ${WET_TOWEL}.`,
    `Microwave them on full power for ${press(2)}. ${batch ? `If they're still frozen, give them about ${press(5)}, and turn them over halfway. ` : ""}${HOT}`,
    batch ? "Wrap a strip of nori tightly around each one. If there are none left in the packet, fold and cut another sheet." : "Cut a sheet of nori into strips, as you did the first time. Wrap one tightly around each musubi.",
    "Peel the eggs under water, cut them in half, and eat them cold with a pinch of salt. Never microwave them, because they burst." + (batch ? ` If there are none left, boil 2 more in the basket for ${minutes} minutes.` : ""),
  ].filter(Boolean) } };
}

/* ---------- The recipes ---------- */

// The parts of a dinner that can be swapped. A recipe lists the options that it takes, in slots.
const SLOTS = {
  burgers: { from: BURGERS, ask: "How many burgers?" },
  spread: { from: SPREADS, ask: "Which burger sauce?" },
  sauce: { from: SAUCES, ask: "Which sauce?", add: "sauce" },
  greens: { from: GREENS, ask: "Which greens?", add: "greens" },
  side: { from: SIDES, ask: "What on the side?", add: "side" },
  plates: { from: PLATES, ask: "How many plates?" },
  pork: { from: PORK, ask: "Which pork?" },
  cheese: { from: CHEESES, ask: "Which cheese?" },
  musubi: { from: MUSUBI, ask: "How many meals?" },
};
const ANY_GREENS = Object.keys(GREENS), ANY_SIDE = Object.keys(SIDES);

const STALKS = { id: "stalks", options: [["Thin asparagus", "About as thick as a pencil"], ["Thick asparagus", "Closer to a finger"]], usual: 0 };
const THICK = "Match its thickest part to the line";

const BROWN_BITS = ["Scrape up the brown bits.", "They stick to the pan when the meat browns, and they're most of the flavour of the sauce."];
const DRY_MUSHROOMS = ["Leave the mushrooms alone.", "They brown where they touch the pan. The salt goes in at the end, because it draws water out of them."];
const SAUCE_TIPS = {
  garlic: [["Cook the greens in the same pan.", "They pick up the butter, the garlic and the brown bits."], ["Pour the pan butter over the plate.", "With the juices from the steak stirred in, that is your sauce."]],
  lemon: [["Make the sauce in the same pan.", "The butter picks up the garlic and the brown bits. Start with a teaspoon of lemon, because too much hides the rest."]],
  mushrooms: [DRY_MUSHROOMS],
  creamy: [DRY_MUSHROOMS, BROWN_BITS],
  soy: [["Stop when it's like syrup.", "The sauce gets thicker as it cools. If it goes too far, stir in a splash of water."]],
};
const sauceTips = c => [...SAUCE_TIPS[c.sauce], ...(c.side === "mash" ? [["Put butter in the mash before the milk.", "That keeps it creamy instead of gluey."]] : [])];
// What to buy when a recipe makes 2 or 3 dinners, because the greens and the rice are cooked fresh for each of them. What isn't here is enough as it is.
const FOR_MORE = {
  2: { asparagus: "2 bunches. 1 for each dinner", beans: "300 g. 150 g for each dinner", broccoli: "1 head. Half of it for each dinner" },
  3: { asparagus: "3 bunches. 1 for each dinner", beans: "450 g. 150 g for each dinner", broccoli: "2 heads. Half of one for each dinner", rice: "2 packets (250 g). Half of one for each dinner" },
};
const forDinners = (count, items) => items.map(item => FOR_MORE[count][item.id] ? { ...item, buy: FOR_MORE[count][item.id] } : item);
const dishItems = (c, main, others, tools) => [...main, ...extras(c), ...others, BUTTER, GARLIC_BULB, ...(c.greens === "salad" && c.spread !== "lemon" ? [LEMON] : []), ...kitchen(c), ...tools];
const dishAmounts = (c, own, side = SIDES[c.side].amount, oil = 2) => [...own, GREENS[c.greens].amount, side, oil + " teaspoons of oil, salt and pepper"].filter(Boolean);

const IN_MICROWAVE = ["Oregon State University", "https://extension.oregonstate.edu/imported-publication/microwave-fresh-vegetables", "for the greens in the microwave"];
const REHEATED = ["Panasonic Australia", "https://www.panasonic.com/au/consumer/household/kitchen-appliances-learn/article/microwave-reheating-times-common-leftovers.html", "for the minutes that leftovers take"];
// Whose recipes a dinner comes from: its own first, and then those of its parts
const sources = (c, own) => [...own, SAUCES[c.sauce]?.from, friesGreens(c) || GREENS[c.greens].frozen ? GREENS[c.greens].from : wavesGreens(c) && IN_MICROWAVE, SIDES[c.side]?.from, REHEATED].filter(Boolean);

const RECIPES = [
  {
    id: "steak", name: "Steak",
    slots: { sauce: ["garlic", "mushrooms", "creamy", "soy"], greens: ANY_GREENS, side: ANY_SIDE },
    usual: { sauce: "garlic", greens: "asparagus", side: c => c.sauce === "soy" ? "rice" : "mash" }, makes: c => c.count + 1,
    choices: [
      { id: "count", options: [["1 steak", "Keep the other one if you got 2"], ["2 steaks", "Cook both at once"]], usual: 0 },
      { id: "thick", cm: [1, 1.5, 2, 2.5, 3, 3.5, 4], means: THICK, usual: 2.5 },
      { id: "fat", options: [["Strip of fat", "A white edge along one side"], ["No strip of fat", "No white edge"]], usual: 0 },
      { id: "done", options: [["Medium-rare", "Deep pink and juicy inside"], ["Medium", "Light pink inside"], ["Well done", "Brown all the way through"]], usual: 0 },
      STALKS, SLICED,
      { id: "early", options: [["Salt it first", "40 minutes in the fridge. Tastes best"], ["In a hurry", "Salted just before the pan"]], usual: 0 },
    ],
    plan: meatPlan("steak"), items: meatItems("steak"), amounts: meatAmounts("steak"), food: meatFood("steak"), from: c => sources(c, MEATS.steak.from),
    shopSize: [2.5, "About this thick is easiest"],
    video: { url: "https://www.youtube.com/watch?v=AmC9SmCBUj4", name: "Watch Gordon Ramsay do it (2½ min)",
      note: "He uses a stove, but the method is the same. You can leave out the thyme, and you don't need to take the steak out of the fridge early." },
    flavour: c => [
      ["Salt the steak before you do anything else.", "After about 40 minutes the salt has soaked in and the outside has dried, so it browns properly. In a hurry? Salt it right before it goes in the pan instead."],
      ["Get it deep brown all over.", "Most of the flavour is in the crust. You need a dry steak and a hot pan, and you flip it every minute."],
      ["Finish it in garlic butter.", "For the last 2 minutes, keep spooning the foaming butter over the steak."],
      ...sauceTips(c),
    ],
    small: "Cook all of it, then serve half of the steak and the side with all of the greens. The rest is tomorrow's lunch.",
    notes: [
      ["Is it done?", "Cut a small slit in the thickest part and look. With a thermometer, the middle should reach 54°C for medium-rare or 60°C for medium after the steak has rested for 5 minutes. A whole steak can be pink inside as long as the outside is well browned. Mince and tenderised steak can't."],
      ["Got a pack of 2?", "Cook both and eat the second one cold, or keep it raw. A raw steak lasts 3 days in the fridge or 6 months in the freezer. Move a frozen one to the fridge the night before."],
      ["Cooking for two?", "Slice the steak on a board and serve it at the table, with the rest on the side."],
    ],
  },

  {
    id: "salmon", name: "Salmon",
    slots: { sauce: ["lemon", "soy", "mushrooms", "creamy"], greens: ANY_GREENS, side: ANY_SIDE },
    usual: { sauce: "lemon", greens: "asparagus", side: c => c.sauce === "soy" ? "rice" : "small" }, makes: c => c.count + 1,
    choices: [
      { id: "count", options: [["1 piece", "Keep the other one if you got 2"], ["2 pieces", "Cook both at once"]], usual: 0 },
      { id: "skin", options: [["Skin on", "Grey and shiny on one side"], ["No skin", "Orange all over"]], usual: 0 },
      STALKS, SLICED,
      { id: "thick", cm: [1.5, 2, 2.5, 3, 3.5, 4], means: THICK, usual: 2.5 },
    ],
    plan: meatPlan("salmon"), items: meatItems("salmon"), amounts: meatAmounts("salmon"), food: meatFood("salmon"), from: c => sources(c, MEATS.salmon.from),
    video: { url: "https://www.youtube.com/watch?v=522BBAsijU0&t=393s", name: "Watch Jessica Gavin do it (2 min)",
      note: "It starts where she heats the pan. The part without skin comes straight after. She makes the sauce a little differently." },
    flavour: c => [
      ["Dry it really well.", "Wet fish sticks to the pan and steams. Dry skin goes as crisp as a chip."],
      ["Salt it by weight.", "Use 1 big pinch for every 100 g, the same as for a steak. Fish without enough salt tastes plain. With soy sauce, 1 pinch is enough."],
      ["Cook it mostly on its skin.", "The skin takes the heat, so the fish above it stays juicy."],
      ["Don't move it.", "It lets go of the pan by itself when the skin is crisp."],
      ...sauceTips(c),
    ],
    small: "Have half of the salmon if the piece is big, with all of the greens, and half of the side and the sauce.",
    notes: [
      ["Is it done?", "Twist a fork in the thickest part. Cooked salmon is pale all the way through and comes apart easily. With a thermometer, that is 63°C in the middle."],
      ["Got 2 pieces, or a big one?", "Cook it all and eat the rest cold, or keep a second piece raw in the fridge for up to 3 days. Only freeze it if the packet doesn't say that it was frozen before."],
    ],
  },

  {
    id: "chicken", name: "Chicken",
    slots: { sauce: ["creamy", "soy", "mushrooms", "lemon"], greens: ANY_GREENS, side: ANY_SIDE },
    usual: { sauce: "creamy", greens: "broccoli", side: c => c.sauce === "soy" ? "rice" : "mash" }, makes: () => 1,
    choices: [STALKS, SLICED, { id: "thick", cm: [1.5, 2, 2.5, 3], means: THICK, usual: 2 }],
    plan: meatPlan("chicken"), items: meatItems("chicken"), amounts: meatAmounts("chicken"), food: meatFood("chicken"), from: c => sources(c, MEATS.chicken.from),
    flavour: c => [
      ["Use thighs instead of breast.", "They have more flavour, and they stay juicy even if they cook a few minutes too long."],
      ["Dry them well, and don't move them.", "The brown side is where the flavour is. Chicken lets go of the pan by itself when it has browned."],
      ...sauceTips(c),
    ],
    small: "Have one piece of chicken with all of the greens, and half of the side and the sauce. The rest is tomorrow's lunch.",
    notes: [
      ["Is it done?", "Cut into the thickest piece. Cooked chicken is white all the way through, and the juice is clear. With a thermometer, that is 75°C in the middle. Never eat it pink."],
      ["Got a big packet?", "Raw chicken lasts 2 days in the fridge or 6 months in the freezer. Butter chicken uses up 4 thighs."],
    ],
  },

  {
    id: "stroganoff", name: "Stroganoff",
    slots: { greens: ANY_GREENS, side: ["pasta", "mash", "leftover", "rice", "small", "chunks", "none"] },
    usual: { greens: "broccoli", side: "pasta" }, makes: () => 2,
    choices: [STALKS, SLICED],
    plan: stroganoffPlan,
    items: c => forDinners(2, dishItems(c, [
      { id: "beef", group: "fresh", name: "Steak for strips", buy: "About 250 g", photo: "buy-steak", or: "Rump is the cheapest that works. Porterhouse, sirloin and scotch fillet do too. Stewing beef stays tough." },
      { ...MUSHROOM_ITEM },
      { id: "sour-cream", group: "fresh", name: "Sour cream", buy: "Smallest tub", photo: "buy-sour-cream", or: "Thickened cream, with a squeeze of lemon." },
    ], [
      { id: "stock", group: "keeps", name: "Beef stock cubes", buy: "1 packet", photo: "buy-stock" },
      { id: "mustard", group: "keeps", name: "Dijon mustard", buy: "Smallest jar", photo: "buy-mustard", or: "Any smooth mustard, or leave it out." },
      { id: "flour", group: "keeps", name: "Plain flour", buy: "Smallest bag. You need a spoonful", photo: "buy-flour", or: "Cornflour. Use half as much." },
    ], [])),
    amounts: c => dishAmounts(c, ["250 g of steak", "about 8 mushrooms (150 g)", ONE_CLOVE, "1 slice of butter (25 g)", "1 big spoonful of flour", "half a beef stock cube", "3 big spoonfuls of sour cream", "1½ teaspoons of Dijon mustard"], ...(c.side === "pasta" ? [pastaFor(2).amount, 3] : [])),
    food: c => total([[30, 2, 465], GREENS[c.greens].food, SIDES[c.side].food]),
    from: c => sources(c, [
      ["RecipeTin Eats", "https://www.recipetineats.com/beef-stroganoff/", "for the stroganoff. That one has an onion too"],
      ["BBC Good Food", "https://www.bbcgoodfood.com/recipes/beef-stroganoff", "for the garlic in it"],
    ]),
    flavour: () => [
      ["Take the beef out while it's still pink.", "It finishes in the sauce. Thin strips go tough after a few minutes in a hot pan."],
      DRY_MUSHROOMS, BROWN_BITS,
      ["Taste it at the end.", "A pinch of salt, or a little more mustard, wakes it up."],
    ],
    small: "The pan holds 2 dinners. Have half of one now, and keep the rest.",
    notes: [
      ["What's left over", "Stock cubes, mustard and flour all keep. The rest of the sour cream is good on potatoes."],
      ["Is there an onion in it?", "Most recipes have one, and this one leaves it out. To use one, slice half of it thinly, and fry it in the butter for 2 minutes before the mushrooms go in."],
    ],
  },

  {
    id: "curry", name: "Butter chicken",
    slots: { greens: ANY_GREENS, side: ["rice", "mash", "leftover", "small", "chunks", "pasta", "none"] },
    usual: { greens: "broccoli", side: "rice" }, makes: () => 3,
    choices: [STALKS],
    plan: curryPlan,
    items: c => forDinners(3, dishItems(c, [
      { id: "chicken", group: "fresh", name: "Chicken thighs", buy: "4 fillets, no bone (500 g)", photo: "buy-chicken", or: "Diced chicken from the packet, which saves the cutting. Breast works too, but give it 10 minutes in the sauce instead of 15." },
      { ...CREAM, or: "Light cream or plain yoghurt. Stir yoghurt in after the pan is off." },
    ], [
      { id: "paste", group: "keeps", name: "Butter chicken paste", buy: "1 jar (about 300 g)", photo: "buy-paste", or: "A jar of butter chicken sauce. Use all of it, and leave out the tomato, water and cream." },
      { id: "tomato", group: "keeps", name: "Tomato paste", buy: "Smallest tub or sachets", photo: "buy-tomato", or: "Half a can of crushed tomatoes. Leave out the water." },
    ], []).filter(item => item.id !== "garlic")),
    amounts: c => dishAmounts(c, ["500 g of boneless chicken thighs", "half a jar of butter chicken paste (150 g)", "2 big spoonfuls of tomato paste (50 g)", "1 slice of butter (25 g)", "150 ml of cream"]),
    food: c => total([[35, 3, 530], GREENS[c.greens].food, SIDES[c.side].food]),
    from: c => sources(c, [
      ["Patak's", "https://pataks.ca/recipes/classic-butter-chicken-curry", "for making it from half a jar of their paste"],
      ["RecipeTin Eats", "https://www.recipetineats.com/butter-chicken/", "for the method, without an onion. That one starts from spices instead of a jar"],
    ]),
    flavour: () => [
      ["Brown the chicken first.", "The brown bits that stick to the pan end up in the sauce."],
      ["Fry the curry paste for a minute.", "Heat brings out the flavour of the spices."],
      ["Give it the whole 15 minutes.", "The sauce gets thicker, and the chicken soaks it up."],
      ["The cream goes in last.", "It keeps the sauce smooth. A slice of butter at the end makes it even richer."],
    ],
    small: "The pan holds 3 dinners. Have half of one now, and keep the rest.",
    notes: [
      ["Is it done?", "Cut the biggest piece in half. It should be white all the way through."],
      ["Got time the night before?", "Cut up the chicken, and stir it into 2 big spoonfuls of plain yoghurt and 2 of the curry paste. Leave it in the fridge until you cook. It makes the chicken softer, and most recipes for butter chicken do it. Use the rest of the half jar in the pan."],
      ["What's left over", "Half a jar of paste keeps for weeks in the fridge, or freeze it for next time. The other half of the cream makes the mushroom sauce for the chicken, steak or salmon."],
      ["Is there an onion in it?", "Some recipes start with one, and this one leaves it out. To use one, slice it thinly, and fry it in the butter for 4 minutes before the curry paste goes in."],
    ],
  },

  {
    id: "burger", name: "Burger",
    slots: { burgers: Object.keys(BURGERS), spread: Object.keys(SPREADS), greens: ["salad", "beans", "broccoli", "asparagus", "edamame", "none"], side: ["none", "small", "chunks", "mash", "leftover", "rice", "pasta"] },
    usual: { burgers: "later", spread: "mustard", greens: "salad", side: "none" }, makes: c => twoBuns(c) ? 2 : 1,
    choices: [STALKS, SLICED],
    plan: burgerPlan,
    items: c => dishItems(c, [
      { id: "mince", group: "fresh", name: "Beef mince", buy: "500 g. Not the extra lean one", photo: "buy-mince", or: `Ready-made burger patties. Cook them for ${c.burgers === "one" ? "a minute longer if they're thicker than 1 cm" : "2 minutes longer if they're thicker than 1.5 cm"}.` },
      { id: "buns", group: "fresh", name: "Burger buns", buy: `${twoBuns(c) ? 2 : 1}, or the smallest packet. Wholemeal has more fibre`, photo: "buy-buns", or: "Any soft roll. Spare buns freeze well." },
      { id: "cheese", group: "fresh", name: "Cheese slices", buy: "Smallest packet", photo: "buy-cheese", or: "Any cheese that melts, sliced thinly." },
      { ...MUSHROOM_ITEM },
    ], [swappable(SPREADS[c.spread].item, "spread")], [{ id: "flip", group: "home", name: "Plastic egg flip" }, ...(c.spread === "mustard" ? [] : [{ id: "mayo", group: "home", name: "Mayonnaise" }]), { id: "ketchup", group: "home", name: "Ketchup" },
      ...(c.burgers === "later" ? [{ id: "box", group: "home", name: "Container with a lid" }] : [])]),
    amounts: c => dishAmounts(c, [...(c.burgers === "one" ? ["125 g of beef mince", "1 slice of cheese"] : ["250 g of beef mince", "2 slices of cheese"]), twoBuns(c) ? "2 burger buns" : "1 burger bun",
      "about 8 mushrooms (150 g)", "1 slice of butter (25 g)" + (c.burgers === "people" ? " and a thin one" : ""), ONE_CLOVE, { gherkins: twoBuns(c) ? "2 gherkins" : "1 gherkin", lemon: "half a lemon", mustard: twoBuns(c) ? "1 big spoonful of mustard" : "half a big spoonful of mustard" }[c.spread], ...(c.spread === "mustard" ? [twoBuns(c) ? "2 big spoonfuls of ketchup" : "1 big spoonful of ketchup"] : twoBuns(c) ? ["2 big spoonfuls of mayonnaise", "1 big spoonful of ketchup"] : ["1 big spoonful of mayonnaise", "half a big spoonful of ketchup"])], undefined, 3),
    food: c => total([[42, 6, c.spread === "mustard" ? 600 : 715], c.burgers === "double" ? [32, 0, 275] : [0, 0, 0], ...[GREENS[c.greens], SIDES[c.side]].map(({ food }) => food.map(n => c.burgers === "people" ? n / 2 : n))]),
    from: c => sources(c, [
      ["RecipeTin Eats", "https://www.recipetineats.com/hamburger-recipe/", "for a patty of only mince, salt and pepper"],
      ["America's Test Kitchen", "https://www.americastestkitchen.com/recipes/16422-mushroom-and-horseradish-cheeseburgers", "for the mushrooms under the cheese"],
      ...{
        gherkins: [
          ["BBC Food", "https://www.bbc.co.uk/food/recipes/spicybeefburger_71357", "for the burger sauce. That one has onion and dill in it too"],
          ["America's Test Kitchen", "https://www.americastestkitchen.com/recipes/12825-smashed-burgers", "for how much sauce goes on, and the gherkin juice in it"],
        ],
        lemon: [
          ["America's Test Kitchen", "https://www.americastestkitchen.com/recipes/4312-classic-burger-sauce", "for the burger sauce. That one has vinegar, sugar and a little relish in it instead of lemon juice"],
          ["BBC Food", "https://www.bbc.co.uk/food/recipes/marie_rose_sauce_06463", "for the lemon juice with mayonnaise and ketchup"],
        ],
        mustard: [["Bon Appétit", "https://www.bonappetit.com/recipe/epi-syn-burger-sauce", "for twice as much ketchup as mustard. That sauce has mayonnaise, gherkin juice and spices in it too"]],
      }[c.spread],
      ["Bon Appétit", "https://www.bonappetit.com/story/how-long-to-cook-burgers-on-a-stove", "for the minutes on each side"],
    ]),
    flavour: c => [
      ["Use nothing but mince.", "Egg, breadcrumbs and onion make it softer and denser, like a rissole. Shape it gently, because squeezing it makes a tough burger."],
      ["Salt the outside, just before it cooks.", "Salt that's mixed in, or that waits on the mince, makes it springy like a sausage."],
      ["Get the pan as hot as it goes.", "That gives you the brown crust, which is most of the flavour."],
      ["Put the mushrooms under the cheese.", "The melted cheese holds them in place, and they get hot again."],
      ["Toast the bun in the garlic butter.", "It tastes better, and it doesn't go soggy."],
      ["Add something sour.", `The ${SPREADS[c.spread].sour} through the cheese and the butter, so that it doesn't taste too rich.`],
    ],
    small: "One burger is a small dinner already. Leave the side out.",
    notes: [
      ["Is it done?", "Cut into the middle. It should be brown all the way through, with no pink. With a thermometer, that is 71°C. A steak can be pink inside, but mince can't, because its germs are mixed all the way through."],
      ["Want it lighter?", "Take the sauce with mustard, or use light mayonnaise. Most of the Calories in the other sauces are in the mayonnaise."],
      ["Want more flavour in the meat?", "Mix some Worcestershire sauce into the mince before you shape it: 1 teaspoon for each burger."],
      ["The rest of the mince", "Press it into more burgers, put baking paper between them, and freeze them for up to 3 months. Move one to the fridge the night before. Raw mince only lasts 2 days in the fridge."],
    ],
  },
  {
    id: "carbonara", name: "Carbonara",
    slots: { plates: Object.keys(PLATES), pork: Object.keys(PORK), cheese: Object.keys(CHEESES), greens: ["none", "salad", "asparagus", "beans", "broccoli", "edamame"] },
    usual: { plates: "one", pork: "guanciale", cheese: "pecorino", greens: "none" }, makes: c => c.plates === "people" ? 2 : 1,
    choices: [{ id: "packet", min: [6, 7, 8, 9, 10, 11, 12, 13, 14], means: "On the back of the packet", says: minutes => "spaghetti that takes " + minutes + " minutes", usual: 12 }, STALKS],
    plan: carbonaraPlan,
    items: c => {
      const pork = PORK[c.pork], salad = c.greens === "salad", names = { pepper: "Black pepper, best in a grinder", pot: "Electric pot and its lid" };
      return [
        { ...swappable(pork.item, "pork"), buy: pork.item.buy + pork.need[platesFried(c)] }, swappable(CHEESES[c.cheese].item, "cheese"),
        { id: "eggs", group: "keeps", name: "Eggs", buy: "Smallest carton, free-range. You need " + YOLKS[platesNow(c)], photo: "buy-eggs" },
        { id: "spaghetti", group: "keeps", name: "Spaghetti", buy: "1 packet (500 g)", photo: "buy-spaghetti", or: "Any long pasta, such as linguine or bucatini." },
        swappable(GREENS[c.greens].item, "greens"), salad && LEMON,
        ...kitchen({ ...c, side: "none" }, true).filter(item => item.id !== "bowl" && (item.id !== "oil" || pork.oil || salad)).map(item => ({ ...item, name: names[item.id] ?? item.name })),
        { id: "bowls", group: "home", name: "3 small bowls" }, { id: "grater", group: "home", name: "Grater with small holes" }, { id: "tongs", group: "home", name: "Tongs with plastic tips" },
      ].filter(Boolean);
    },
    amounts: c => {
      const n = platesNow(c), pork = PORK[c.pork];
      return [SPAGHETTI[n] + " of spaghetti", pork.need[platesFried(c)] + " of " + pork.word, YOLKS[n] + " egg yolk" + (n ? "s" : ""), spoonfuls(IN_SAUCE[n] + ON_TOP[n]) + " of finely grated " + CHEESES[c.cheese].word + " (" + ["15 g", "25 g", "50 g"][n] + ")",
        ["a good pinch", "¼ teaspoon", "½ teaspoon"][n] + " of ground black pepper", ["1 teaspoon", "1 teaspoon", "1½ teaspoons"][n] + " of salt for the water", pork.oil && "1 teaspoon of oil", GREENS[c.greens].amount, c.greens === "salad" && "half a lemon and a little oil"].filter(Boolean);
    },
    food: c => total([...[[13, 3, 350], [5, 0, 105], PORK[c.pork].food, CHEESES[c.cheese].food].map(food => food.map(n => c.plates === "small" ? n / 2 : n)), GREENS[c.greens].food.map(n => c.plates === "people" ? n / 2 : n)]),
    from: c => sources(c, [
      ["GialloZafferano", "https://ricette.giallozafferano.it/Spaghetti-alla-Carbonara.html", "for the amounts and the method"],
      ["Accademia Italiana della Cucina", "https://www.accademiaitalianadellacucina.it/sites/default/files/notizie_files/2009_03_06_4_ricette.pdf", "for mixing it in the pan, and the cooking water in the eggs"],
      ["The i Paper", "https://inews.co.uk/inews-lifestyle/perfect-carbonara-scientific-formula-1931266", "for the heat at which egg yolk gets thick"],
      ["Luciano Monosilio", "https://www.lacucinaitaliana.it/article/carbonara-trucchi-ricetta-del-re-luciano-monosilio", "for warming the eggs gently, to about 60°C"],
    ]),
    video: { url: "https://www.youtube.com/watch?v=3AAdKl1UYZs", name: "Watch Antonio Carluccio do it (5 min)",
      note: "He makes it for 2 people, and adds oil to the guanciale. Like this page, he takes the heat away before the eggs go in." },
    flavour: c => [
      ["Nothing else goes in.", "No cream, no garlic and no onion. The sauce is only egg yolk, cheese, pepper and a little cooking water."],
      ["Start the " + PORK[c.pork].word + " in a cold pan.", "The fat melts slowly, and the pieces fry in it. They go crisp without burning."],
      ["Grate the cheese as finely as you can.", "Fine cheese melts into the sauce. Thick shreds turn into lumps."],
      ["Turn the pan off before the eggs go in.", "Egg yolk gets thick at about 65°C, which makes the sauce creamy, and scrambles at 70°C. The hot spaghetti is enough to warm it."],
      ["Use the cooking water.", "It's full of starch from the spaghetti, which keeps the sauce smooth."],
      ["Eat it straight away.", "The sauce is at its best for the first few minutes."],
    ],
    small: "Tap the word <b>Carbonara</b> on the front page, and pick <b>Small plate</b>. It uses half of everything. A small one that's fresh tastes better than half a plate that's heated up again.",
    notes: [
      ["Is the egg cooked?", "The hot spaghetti heats the yolks until they get thick, but not all the way through. So use clean eggs without cracks, straight from the fridge and within their date. Children under 2, and people who are pregnant, over 70 or have a weak immune system, shouldn't eat it."],
      ["Guanciale, pancetta or bacon?", "Guanciale is cured pork cheek. It has the most fat and flavour, and it's what Rome uses. Pancetta is cured pork belly, and comes closest. Bacon is smoked, so the whole dish tastes a bit smoky."],
      ["What's left over", "Guanciale keeps for 2 weeks in the fridge, or 3 months in the freezer. A block of pecorino keeps for a month. Wrap both in baking paper. The egg whites keep for 3 days, and they are good in scrambled eggs."],
      ["Other pasta", "Rigatoni is just as Roman. Cook it in the wire basket, and tip it into the pan."],
    ],
  },
  {
    id: "musubi", name: "Spam musubi",
    slots: { musubi: Object.keys(MUSUBI), greens: ["edamame", "salad", "broccoli", "beans", "asparagus", "none"] },
    usual: { musubi: "batch", greens: "edamame" }, makes: c => MUSUBI[c.musubi].meals,
    choices: [{ id: "yolk", options: [["Runny yolk", "6 minutes"], ["Soft yolk", "8 minutes"], ["Hard yolk", "10 minutes"]], says: i => `a ${YOLK[i][0]} yolk`, usual: 1 }, STALKS],
    plan: musubiPlan,
    items: c => {
      const salad = c.greens === "salad", batch = c.musubi === "batch", names = { pot: "Electric pot, its lid and basket", bowl: "2 big bowls, 1 for the microwave" }, list = [
        swappable(GREENS[c.greens].item, "greens"), salad && LEMON,
        { id: "spam", group: "keeps", name: "Spam", buy: batch ? "1 tin (340 g)" : "1 tin (340 g). You need half of it", photo: "buy-spam", or: "Every kind works. The one with less salt is a good choice, because the soy sauce is salty too. Lite has half the fat." },
        { id: "nori", group: "keeps", name: "Nori", buy: "1 packet of big sheets, for sushi", photo: "buy-nori", or: "It may be called yaki nori. The small snack sheets are too short." },
        { id: "sesame", group: "keeps", name: "Roasted sesame seeds", buy: "Smallest packet, white ones", photo: "buy-sesame", or: "Plain sesame seeds. Stir them in a dry pan on MED until they're golden. Or a jar of furikake, which is the whole sprinkle ready-made." },
        { id: "sushi-rice", group: "keeps", name: "Sushi rice", buy: "Smallest bag", photo: "buy-sushi-rice", or: "Calrose, or any other short or medium grain white rice. Jasmine and basmati rice don't stick together." },
        { id: "eggs", group: "keeps", name: "Eggs", buy: batch ? "12 in a carton, free-range. You need 2 for each meal" : "Smallest carton, free-range. You need 4", photo: "buy-eggs" },
        { ...SOY }, { id: "sugar", group: "keeps", name: "Brown sugar", buy: `Smallest bag. You need ${batch ? "3 spoonfuls" : "a spoonful or two"}`, photo: "buy-sugar", or: "Any white or raw sugar." },
        ...kitchen({ ...c, side: "rice" }, true).filter(item => item.id !== "pepper" && (item.id !== "oil" || salad)).map(item => ({ ...item, name: names[item.id] ?? item.name })),
        { id: "bowls", group: "home", name: "2 small bowls" }, { id: "flip", group: "home", name: "Plastic egg flip" }, { id: "cling", group: "home", name: "Cling wrap" }, { id: "box", group: "home", name: batch ? "Freezer bag or a container" : "Container with a lid" },
      ].filter(Boolean);
      return c.musubi === "people" ? list : forDinners(2, list); // the greens for the day and the day after
    },
    amounts: c => [...(c.musubi === "batch" ? ["1 tin of Spam (340 g)", "2 mugs of sushi rice (400 g) and 3 mugs of water", "2 eggs for each meal", "2 sheets of nori, and 2 more for the ones in the freezer",
      "2 big spoonfuls of roasted sesame seeds", "4 big spoonfuls of soy sauce", "3 big spoonfuls of brown sugar, and 2 big pinches for the sprinkle", "2 big pinches of salt"]
      : ["half a tin of Spam (170 g)", "1 mug of sushi rice (200 g) and 1½ mugs of water", "4 eggs", c.musubi === "people" ? "2 sheets of nori" : "1 sheet of nori, and 1 more for the next day",
        "1 big spoonful of roasted sesame seeds", "2 big spoonfuls of soy sauce", "1½ big spoonfuls of brown sugar, and a big pinch for the sprinkle", "a big pinch of salt"]),
      GREENS[c.greens].amount && GREENS[c.greens].amount + (c.musubi === "people" ? "" : ", for each meal"), c.greens === "salad" && "half a lemon and a little oil"].filter(Boolean),
    food: c => total([[33, 2, 825], GREENS[c.greens].food.map(n => c.musubi === "people" ? n / 2 : n)]),
    from: c => sources(c, [
      ["Foodland Hawaii", "https://www.foodland.com/recipe/spam-musubi", "for the glaze, and for how the musubi are put together"],
      ["The Kitchn", "https://www.thekitchn.com/spam-musubi-recipe-23707399", "for the minutes at the pan, the plain rice, and the tin that shapes it"],
      ["NYT Cooking", "https://cooking.nytimes.com/recipes/1020160-spam-musubi", "for how much rice goes in each one, and the width of the nori"],
      ["The Seattle Times", "https://www.seattletimes.com/life/food-drink/spam-musubi-is-a-swoon-worthy-hawaiian-snack-and-so-simple-to-make", "for browning all the Spam before the glaze goes in, and for the sprinkle, which is chef Sheldon Simeon's. That one has dried fish in it too"],
      ["Just One Cookbook", "https://www.justonecookbook.com/how-to/homemade-furikake-rice-seasonings", "for the sprinkle on the eggs"],
      ["Simply Recipes", "https://www.simplyrecipes.com/microwave-rice-recipe-7099898", "for the rice in the microwave"],
      ["RecipeTin Eats", "https://www.recipetineats.com/how-to-boil-eggs/", "for the eggs"],
      ["Christie at Home", "https://christieathome.com/blog/spam-musubi", "for heating them up, with fresh nori"],
      c.musubi === "batch" && ["The Wicked Noodle", "https://www.thewickednoodle.com/spam-musubi", "for freezing them, and how long they keep"],
    ]).filter(source => source !== REHEATED),
    video: { url: "https://www.youtube.com/watch?v=Q7C5JCMgkoE", name: "Watch a chef from Hawaii (5 min)",
      note: "He puts the sugar and the soy sauce straight in the pan, and he has a plastic mould for the rice. He also uses half a sheet of nori for each one, which covers all of it." },
    flavour: () => [
      ["Leave the rice plain.", "In Hawaii it isn't seasoned like sushi rice. The Spam, the glaze and the sprinkle have enough salt for all of it."],
      ["Use roasted sesame seeds.", "They taste nutty, and they crunch. Pale seeds taste of almost nothing until they've been in a hot pan."],
      ["Get the Spam brown before the glaze goes in.", "The crisp brown side is where the flavour is. It can't get any browner once it's wet."],
      ["Let the glaze get sticky.", "It should coat the slices like syrup. Turn the pan down first, because sugar burns quickly."],
      ["Shape it while the rice is warm.", "Warm rice sticks together. Cold rice crumbles."],
      ["Put the nori on just before you eat.", "It's at its best when it's still a bit crisp. That's why the ones for later are made first, without it."],
    ],
    small: "Have 1 musubi and 1 egg. Wrap the other one in cling wrap like the ones for later, without nori.",
    notes: [
      ["How long do they keep?", "Eat the ones in the fridge the next day, because cold rice goes hard. Cooked rice shouldn't stay there for more than 2 days. In the freezer they keep for a month."],
      ["Only used half of the tin?", "The rest keeps for 3 days in a container in the fridge. Make 4 more musubi with it, so keep the tin too. Or fry the slices for breakfast, with eggs and rice, as people in Hawaii do."],
      ["Want it lighter?", "Spam Lite has half the fat. That saves about 110 Calories for 2 musubi."],
      ["The sprinkle", "Its Japanese name is furikake, and many people in Hawaii put it between the rice and the Spam. Asian shops sell jars of it, often with dried fish in it. What's left is good on any rice or egg."],
      ["Want more nori?", "Use half a sheet for each musubi. The chef in the video prefers that, because it holds everything together, and you taste it in every bite."],
      ["Bigger eggs?", "The minutes are for large eggs (a dozen is 600 g). Extra-large ones (700 g) need 30 seconds more."],
      ["Who should have a hard yolk?", "Children under 2, and people who are pregnant, over 70 or have a weak immune system."],
    ],
  },
];
