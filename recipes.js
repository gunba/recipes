// The recipes on the site. README.md describes the fields. Photo names refer to img/NAME.webp and img/NAME-s.webp.

/* ---------- The electric pot and pan ---------- */

// The marks on their dials, in degrees from off. A setting with a slash is halfway between two marks, and isn't printed on the dial.
const COOKERS = {
  pot: { name: "Pot", model: "Sunbeam DF4500A", marks: { 1: 110, 2: 132, 3: 154, 4: 176, 5: 198, 6: 220, 7: 242, 8: 264, 9: 286, 10: 308 } },
  pan: { name: "Pan", model: "Sunbeam SKM4000DF", marks: { 0: 0, MIN: 105, MED: 215, "MED/MAX": 262, MAX: 310 } },
};
// The heat of a frame or a cue: which cooker, and the setting on its dial. 0 is off at the wall.
const BOIL = ["pot", 6], SIMMER = ["pot", 3], POT_OFF = ["pot", 0];
const SEAR = ["pan", "MAX"], FRY = ["pan", "MED/MAX"], PAN_OFF = ["pan", 0];

/* ---------- Steps that recipes share ---------- */

const BASKET = "Pull the handle of the wire basket out until it clicks. Put the basket in the empty pot, and the potatoes in the basket.";
const COVER = "Add cold tap water until the potatoes are just covered.";
const SALT_WATER = "Add 2 teaspoons of salt. It sounds like a lot, but most of it stays in the water.";
const GARLIC = "<b>Garlic:</b> pull 2 pieces off the bulb. Press each one under a mug until it cracks, then peel it.";
const ASPARAGUS = "<b>Asparagus:</b> rinse it and dry it. Bend one stalk until it snaps, and throw away the tough end. Cut the rest at the same place.";
const CHUNKS = [
  "Wash 2 potatoes under the tap. Leave the skin on.",
  "Cut each one in half. Lay the flat side down, so that it can't roll.",
  "Cut the halves into chunks about 3 cm wide. Keep the fingertips of your other hand tucked in.",
];
const NO_POWER = cooker => ["Nothing is happening", `Check that it's on at the wall, and that the plug with the dial is pushed all the way into the ${cooker}.`];
const SMOKING = ["Smoking a lot", "It's too hot. Turn the dial down to MED until it stops. Leave the pan where it is, because it's too hot to move."];
const BLACK_BUTTER = ["Butter going black", "Turn the dial down to MED and add a fresh piece of butter, which cools it down."];
const FIRE = ["Flames in the pan", "Turn it off at the wall and put the pan's lid on. Never use water, and don't move the pan. If it keeps burning, leave, close the door and call 000."];

const boil = photo => ({
  id: "boil", photo, do: "Boil the water", heat: BOIL,
  how: [
    "Put the pot on the bench, plug it in and turn it on at the wall. Turn its dial until the 6 is next to the light.",
    "Rest the lid on top. It's fine if the basket's handle stops it from closing.",
    "Now there's nothing to do for about 8 minutes. Stay in the kitchen, and start checking after 5.",
    "It's boiling when big bubbles keep bursting all over the top, like this. Tilt the lid away from you when you look, because the steam is hot.",
  ],
  wrong: [["Only tiny bubbles", "It isn't boiling yet. Put the lid back on and give it a few more minutes."], NO_POWER("pot")],
});
const simmer = (photo, minutes, until) => ({
  id: "simmer", photo, do: "Turn it down to this", heat: SIMMER,
  how: [
    "Take the lid off. Turn the dial down to 3, so that the bubbles get small and gentle.",
    `Let the potatoes cook like this for ${minutes} minutes. This page counts the time, and rings when ${until}.`,
  ],
  onArrive: { id: "potatoes", minutes, photo, rings: true },
  wrong: [["Still boiling hard", "Turn the dial down to 2. It takes a minute to calm down."], ["No bubbles", "It's normal for them to stop and start. If they stay away for a minute, turn the dial up to 4."],
    ["Foam climbing up", "Stir it, and turn the dial down to 2."]],
});
const soft = (photo, timer, cooking) => ({
  id: "soft", photo, do: "Are they soft?", prompt: "Tap if they're soft", uses: timer,
  how: [
    "Lift the basket out slowly by its handle, and hook it on the rim of the pot. The water runs out by itself.",
    "Push a small knife into the biggest potato. If it slides in easily, they're cooked.",
    "If it doesn't, lower the basket back in for 3 more minutes.",
  ],
  notYet: { name: "Still hard", id: timer, minutes: 3, photo: cooking, rings: true },
});
const heatPan = meanwhile => ({
  id: "heat", photo: "pan-clean", do: "Turn the pan on", heat: SEAR, prompt: "Tap when it's on",
  how: [
    "Turn on the kitchen fan, or open a window. A little smoke is normal.",
    "Put the empty pan on the bench, away from the wall. Plug it in, turn it on, and turn its dial until MAX is next to the light.",
    `Don't put any oil in yet. It takes about 6 minutes to get hot, and this page counts them. ${meanwhile}`,
  ],
  onLeave: { id: "pan", minutes: 6, photo: "pan-clean" },
  wrong: [["The light went off", "That's good. It goes off when the pan is hot enough, and comes back on to keep it hot."], NO_POWER("pan")],
});
const PAN_WAIT = { waits: "pan", photo: "pan-clean", do: "Nothing to do", more: "The pan is getting hot.", prompt: "It rings when it's hot" };
const oil = (first, goes) => ({
  id: "oil", photo: "pan-oil", do: "Oil in the pan", heat: SEAR, prompt: `Tap as the ${goes} in`, uses: "pan",
  how: [
    first,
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

// Asparagus cooks in what the steak or the salmon left in the pan: 4 minutes for thin stalks (0) and 6 for thick ones (1).
// first is what the screen says as it goes in, and second what changes on the one after it, where there is time for another job.
function addAsparagus(add, thickness, tool, first, second) {
  add(60, { photo: "pan-6", ...first });
  for (let minute = 1; minute < [4, 6][thickness]; minute++) {
    add(60, { photo: minute === 1 ? "pan-6" : "pan-7", do: "Roll it around", more: `Use the ${tool}, so that every side cooks.`, ...(minute === 1 ? second : {}) });
  }
  add(30, { photo: "pan-7", heat: PAN_OFF, do: "Easy to cut? Pan off", more: "Lift out the thickest stalk and cut it on the plate. If it's still hard, press +1 min. If it's soft, turn the pan off at the wall." });
}

/* ---------- Steak ---------- */

// Minutes in the pan for a steak from the fridge that is turned every minute, by its thickness in cm: medium-rare,
// medium, well done. They are for a pan at about 200°C that is turned down to 160°C near the end.
const STEAK_MINUTES = { 1: [2, 2, 3], 1.5: [3, 4, 5], 2: [5, 6, 8], 2.5: [7, 8, 11], 3: [9, 11, 16], 3.5: [12, 15, 22], 4: [16, 20, 28] };

// From the steak going in to the asparagus being ready. The butter goes in for the steak's last two minutes (the last
// one if it is thin), and the dial goes down a minute earlier, because the pan is slow to cool. The photos follow the
// side that faces up: odd flips show the first side, which has the strip of fat at the bottom.
const steakRun = ({ count, thick, done, fat, stalks }) => timeline(SEAR, add => {
  const minutes = STEAK_MINUTES[thick][done], butter = minutes - (minutes > 4 ? 2 : 1), down = Math.min(8, Math.max(1, butter - 1));
  const both = count === 1, it = both ? "them" : "it", turn = both ? "Flip both" : "Flip", labels = both ? [[50, 86, "The same for both"]] : [];

  if (fat === 0) add(60, { labels, photo: "pan-fat", do: both ? "Hold them on their fat" : "Hold it on its fat",
    more: both ? "Stand them side by side on their white edges and hold them together with the tongs. They should sizzle." : "Stand it up on its white edge and hold it there with the tongs. It should sizzle." });
  add(60, { labels, photo: "pan-0", do: `${fat === 0 ? `Lay ${it} flat.` : both ? "Steaks in." : "Steak in."} Leave ${it} alone`,
    more: `Lay ${it} down away from you, so that the oil can't splash you.${both ? " Leave a gap between them." : ""} Don't touch ${it} until the beep.` });
  for (let flip = 1; flip < minutes; flip++) {
    const first = flip % 2 === 1, browning = flip === 1 ? "pan-1" : flip === 2 ? "pan-2" : first ? "pan-3" : "pan-2b", buttery = first ? "pan-5" : "pan-4";
    const lower = flip === down ? { heat: FRY } : {}, dial = "turn the dial down to halfway between MED and MAX";
    if (flip === butter) add(60, { labels, flip: true, ...lower, photo: buttery, do: turn + ". Butter and garlic in",
      more: `${flip === down ? "T" + dial.slice(1) + ". " : ""}Add your second slice. As it melts, keep spooning it over ${both ? "both" : "the steak"}.` });
    else if (flip > butter) add(60, { labels, flip: true, photo: buttery, do: turn + ". Keep spooning", more: `Turn ${it} over, then keep spooning the melted butter over ${it}.` });
    else if (flip === down) add(60, { labels, flip: true, ...lower, photo: browning, do: turn + ". Dial down", more: `Turn ${it} over with the tongs. Then ${dial}.` });
    else add(60, { labels, flip: true, photo: browning, do: turn, more: `Turn ${it} over with the tongs.` });
  }
  add(40, { labels, photo: "rest", again: { photo: "pan-5", heat: FRY }, do: both ? "Steaks out" : "Steak out",
    more: `Put ${it} on the clean plate. Cut a small slit in the thickest part${both ? " of the bigger one" : ""}. It should be ${["deep pink", "light pink", "brown"][done]}. If it's too red, put ${it} back and press +1 min.` });
  addAsparagus(add, stalks, "tongs", { do: "Asparagus in", more: "Put it in the same pan. Leave the melted butter in, because it's your sauce. Add a pinch of salt." },
    { more: "Use the tongs. Then warm your dinner plate under the hot tap, and dry it." });
});

function steakPlan(c) {
  const both = c.count === 1, it = both ? "them" : "it", steak = both ? "steaks" : "steak", goes = both ? "steaks go" : "steak goes";
  const minutes = STEAK_MINUTES[c.thick][c.done], inPan = minutes + (c.fat === 0 ? 1 : 0), out = 47 + inPan;
  return {
    title: "Steak, asparagus & mash",
    minutes: out + [9, 11][c.stalks],
    clock: [
      { id: "salt", at: 0, photo: "salted", name: "Salt the steak" },
      { id: "cut", at: 5, photo: "chop", name: "Potatoes in the pot", frames: ["cut", "water"] },
      { id: "boil", at: 11, photo: "basket-boil", name: "Boil the water" },
      { id: "simmer", at: 19, photo: "basket-2", name: "Turn it down for 15 minutes" },
      { id: "ready", at: 24, photo: "board", name: "Get the rest ready" },
      { id: "drain", at: 34, photo: "basket-drain", name: "Take the potatoes out", frames: ["soft", "bowl"] },
      { id: "mash", at: 39, photo: "bowl-mash", name: "Mash them while the pan heats", frames: ["heat", "mash"] },
      { id: "steak", at: 45, photo: "pan-4", name: "Cook the steak", frames: ["oil", "steak"] },
      { id: "asparagus", at: Math.max(50, out), photo: "pan-7", name: "Cook the asparagus", heat: FRY, how: [
        "When the steak is out, put the asparagus in the same pan with a pinch of salt. Leave the melted butter in there, because it's your sauce.",
        "Roll it around with the tongs every minute, for about 4 minutes. Thick stalks take 6.",
        "Lift out the thickest stalk and cut it on a plate. When it's soft, turn the pan off at the wall.",
      ] },
      { id: "plate", at: out + [5, 7][c.stalks], photo: "plate-4", name: "Put it on the plate", frames: ["plate-mash", "plate-asparagus", "plate-steak", "plate-butter"] },
    ],
    frames: [
      {
        photo: "salted", do: "What did you get?", more: `Take the ${steak} out of the packet, then tap these until they match.`,
        choices: ["count", "thick", "fat", "done", "stalks"], prompt: "Tap up here when it's right",
      },
      {
        id: "salt", photo: "salted", do: both ? "Salt the steaks" : "Salt the steak",
        how: [
          `If there was a soft pad under the ${steak}, throw it away.`,
          `Press the ${steak} dry with paper towel. The white strip along one edge is fat, not skin. Leave it on.`,
          `Put ${it} on a plate. Sprinkle salt over both sides and the edges: 1 big pinch for every 100 g. The weight is on the packet.`,
          `Put the plate in the fridge for 40 minutes. Don't cover ${it}.`,
          "Wash your hands with soap, because raw meat carries germs.",
        ],
        onLeave: { id: "steak", minutes: 40, photo: "salted" },
      },
      { id: "cut", photo: "chop", do: "Cut up the potatoes", size: [3, "Chunk"], how: CHUNKS },
      { id: "water", photo: "basket-1", do: "Add cold water", how: [BASKET, COVER, SALT_WATER] },
      boil("basket-boil"),
      simmer("basket-2", 15, "they're ready"),
      {
        id: "ready", photo: "board", do: "Get the rest ready",
        labels: [[73, 10.5, "Garlic"], [73, 46, "Butter"], [73, 80, "Lemon"]],
        how: [
          ASPARAGUS,
          GARLIC,
          "<b>Butter:</b> 2 slices, 1 cm thick. One is for the mash and one is for the steak. <b>Lemon:</b> cut in half.",
          `<b>Next to the pan:</b> tongs, a wooden spoon, the pan's lid, and a clean plate for the cooked ${steak}. Don't use the one that held ${it} raw.`,
        ],
      },
      { waits: "potatoes", photo: "basket-2", do: "Nothing to do", video: true, prompt: "It rings when they're ready" },
      soft("basket-drain", "potatoes", "basket-2"),
      {
        id: "bowl", photo: "bowl-chunks", do: "Into a bowl", heat: POT_OFF, prompt: "Tap when they're in the bowl",
        how: [
          "Turn the pot off at the wall. Leave it where it is until the water is cold.",
          "Spoon some of the hot water into a mug until it's half full. It's for the mash.",
          "Tip the potatoes out of the basket into a big bowl. Let them steam for a minute, so that they dry out.",
        ],
      },
      heatPan("Make the mash while you wait."),
      {
        id: "mash", photo: "bowl-mash", do: "Mash them",
        how: [
          "Add your first slice of butter. Press down with a masher or a big fork until there are no big lumps.",
          "Stir in the water that you saved, a splash at a time, until it looks like this. Hot milk is even better.",
          "Taste it. Add salt, a pinch at a time, until it tastes really good. Then put a plate on top to keep it warm.",
        ],
        wrong: [["Too thick", "Add another splash."], ["Too runny", "Microwave it for a minute, then stir."], ["Gluey", "Stop mashing and stir in a little extra butter."]],
      },
      {
        id: "steak", photo: "pan-4", do: "What happens next", prompt: "Tap when you've read it",
        how: [
          `When the ${goes} in, this page runs by itself for ${inPan} minutes. It beeps every minute and shows what to do.`,
          c.fat === 0 ? `Hold ${it} on the strip of white fat for the first minute. Then lay ${it} flat.` : `Lay ${it} flat, away from you.`,
          `At each beep, turn ${it} over with the tongs.`,
          `For the last ${minutes > 4 ? "2 minutes" : "minute"}, add your second slice of butter and the garlic. Keep spooning the melted butter over ${it}.`,
          `Then ${both ? "they rest" : "it rests"} on the clean plate while the asparagus cooks in that pan.`,
        ],
      },
      { waits: "steak", photo: "salted", do: "Nothing to do", more: `The salt is still soaking into the ${steak}.`, prompt: "Tap if you can't wait" },
      PAN_WAIT,
      oil(`Take the ${steak} out of the fridge and press ${it} dry again with paper towel.`, goes),
      {
        run: steakRun(c), do: "Steak, then asparagus", uses: "steak",
        wrong: [["One end is thicker", "Take the steak out and cut it in two on the board. Put only the thick end back in, for another minute or two."],
          SMOKING, ["Grey, not brown", "Press the steak flat with the tongs. For the first few minutes, the dial should be on MAX."], ["Stuck to the pan", "Wait 20 seconds. It lets go when it has browned."],
          BLACK_BUTTER,
          ...(both ? [["They don't both fit", "Cook one after the other. Pack them loosely, because a crowded pan goes cold."]] : []), FIRE],
      },
      {
        id: "plate-mash", photo: "plate-1", do: "Mash first",
        how: ["If the mash has gone cold, microwave it for a minute.", "Put a big spoonful on the plate, a bit to one side.", "Press the back of the spoon into it to make a dip. The melted butter from the pan goes in there at the end."],
      },
      {
        id: "plate-asparagus", photo: "plate-2", do: "Asparagus beside it",
        how: ["Lay the stalks next to the mash, all pointing the same way.", "Squeeze half the lemon over them. Catch the pips in your other hand."],
      },
      {
        id: "plate-steak", photo: "plate-3", do: "Slice the steak", size: [1, "Slice"],
        how: [
          both ? "Move one steak to the chopping board. The other one goes in the fridge once it's cool. Keep any juice." : "Move the steak to the chopping board. If it left some juice on its plate, keep that.",
          "Look for the thin lines running through the meat. Cut across them, not along them, so that it's tender.",
          "Is the middle too red? Turn the pan back on and fry those slices for 30 seconds.",
          "Lean the slices against the mash, with the pink side up.",
        ],
      },
      {
        id: "plate-butter", photo: "plate-4", do: "Pan butter on top", prompt: "Tap to finish",
        how: [
          "The melted butter that's still in the pan is your sauce. You don't need any more butter.",
          `Tip in the juice that the ${steak} left on the plate, and stir. If there isn't any, skip this.`,
          "Spoon it over the steak and into the dip in the mash. Add a pinch of salt and some pepper.",
          "Check that the pan is off at the wall, and eat.",
        ],
      },
    ],
  };
}

/* ---------- Salmon ---------- */

// Minutes in the pan before and after the flip, by thickness in cm: with the skin on, and without it
const SALMON_MINUTES = { 1.5: [[3, 1], [3, 1]], 2: [[4, 2], [4, 2]], 2.5: [[6, 2], [5, 3]], 3: [[7, 3], [6, 4]], 3.5: [[9, 3], [8, 4]], 4: [[11, 4], [9, 6]] };

// The options for what goes with the salmon: small potatoes, normal ones (1) that get cut into chunks, or leftover mash
const SMALL = 0, MASH = 2;

// From the salmon going in to the pan being done
const salmonRun = ({ count, thick, skin, potatoes, stalks }) => timeline(SEAR, add => {
  const [before, after] = SALMON_MINUTES[thick][skin], both = count === 1, it = both ? "them" : "it", crisp = skin === 0;
  const labels = both ? [[50, 86, "The same for both"]] : [], quiet = before * 60 - 90, halves = quiet >= 120 ? 2 : 1;
  add(30, { labels, photo: "pan-fish-1", do: `${crisp ? "Skin side down." : "Salmon in."} Press ${it}`,
    more: `Lay ${it} down away from you, so that the oil can't splash you. Press ${it} flat with the egg flip for 10 seconds.` });
  add(quiet / halves, { labels, photo: "pan-fish-1", heat: FRY, do: `Dial down. Leave ${it} alone`,
    more: `Turn the dial down to halfway between MED and MAX. Don't move ${it}. ${crisp ? "The skin is going crisp." : "The bottom is browning."}` });
  if (halves === 2) add(quiet / 2, { labels, photo: "pan-fish-2", do: `Don't touch ${it} yet`, more: "The sides turn pale from the bottom up. That's how you can see it cooking." });
  add(60, { labels, photo: "pan-fish-side", do: "Look at the side", more: "The pale part should be well over halfway up, like this. If it isn't there yet, press +1 min." });
  add(after * 60, { labels, flip: true, photo: "pan-fish-3", do: both ? "Flip both" : "Flip it",
    more: `Slide the egg flip underneath and turn ${it} over gently. If ${both ? "they stick" : "it sticks"}, wait 30 seconds and try again.` });
  add(40, { photo: "plate-fish-done", again: { photo: "pan-fish-3", heat: FRY }, do: "Salmon out. Is it done?",
    more: `Put it on your dinner plate${crisp ? ", skin up" : ""}. Twist a fork in the thickest part. It should come apart and be pale all through. If not, put it back and press +1 min.` });
  addAsparagus(add, stalks, "wooden spoon", { do: "Butter and garlic in, then asparagus", more: "Put the butter and both pieces of garlic in the same pan. When the butter has melted, add the asparagus and a pinch of salt." },
    potatoes === MASH ? { do: "Roll it. Heat the mash", more: "Roll the asparagus around with the wooden spoon. Then put the mash in the microwave for 2 minutes." } : {});
});

function salmonPlan(c) {
  const both = c.count === 1, it = both ? "them" : "it", crisp = c.skin === 0, small = c.potatoes === SMALL, mash = c.potatoes === MASH;
  const pot = small ? "basket-small" : "basket-white", plates = mash ? ["plate-fish-mash-1", "plate-fish-mash-2", "plate-fish-mash-3"] : ["plate-fish-2", "plate-fish-5", "plate-fish-6"];
  const [before, after] = SALMON_MINUTES[c.thick][c.skin], boiling = small ? 16 : 15;
  // When the pot is finished with, the salmon comes out, and the asparagus comes out
  const potDone = mash ? 0 : 30, salmonOut = potDone + 13 + before + after, panDone = salmonOut + [5, 7][c.stalks];
  const ready = {
    id: "ready", photo: "board-asparagus", do: "Get the rest ready",
    labels: [[73, 10.5, "Garlic"], [73, 64, "Butter"], [73, 90, "Lemon"]],
    how: [
      ASPARAGUS,
      GARLIC,
      "<b>Butter:</b> 1 slice, 1 cm thick. It's for the asparagus and the sauce. <b>Lemon:</b> cut in half. You need one half.",
      "<b>Next to the pan:</b> a plastic egg flip, a wooden spoon, the pan's lid and your dinner plate.",
    ],
  };
  return {
    title: "Salmon & asparagus",
    minutes: panDone + 4,
    clock: [
      ...(mash ? [{ id: "ready", at: 0, photo: "board-asparagus", name: "Get everything ready", frames: ["mash", "ready"] }] : [
        { id: "pot", at: 0, photo: pot + "-1", name: "Potatoes in the pot" },
        { id: "boil", at: 5, photo: pot + "-boil", name: "Boil the water" },
        { id: "simmer", at: 13, photo: pot + "-2", name: `Turn it down for ${boiling} minutes` },
        { id: "ready", at: 18, photo: "board-asparagus", name: "Get the rest ready" },
        { id: "drain", at: 30, photo: small ? "basket-small-soft" : "basket-white-drain", name: "Take the potatoes out", frames: ["soft", "bowl"] },
      ]),
      { id: "dry", at: potDone + 5, photo: "salmon-raw", name: "Dry the salmon while the pan heats", frames: ["heat", "dry"] },
      { id: "salmon", at: potDone + 11, photo: "pan-fish-3", name: "Cook the salmon", frames: ["oil", "salmon"] },
      { id: "asparagus", at: salmonOut, photo: "pan-7", name: "Cook the asparagus", heat: FRY, how: [
        "When the salmon is out, put the butter and garlic in the same pan. When the butter has melted, add the asparagus and a pinch of salt.",
        "Roll it around with a wooden spoon every minute, for about 4 minutes. Thick stalks take 6.",
        ...(mash ? ["Heat the mash in the microwave for 2 minutes while you wait."] : []),
        "Lift out the thickest stalk and cut it on a plate. When it's soft, turn the pan off at the wall.",
      ] },
      { id: "plate", at: panDone, photo: plates[2], name: "Put it on the plate", frames: ["plate-potatoes", "plate-asparagus", "plate-sauce"] },
    ],
    frames: [
      {
        photo: "buy-salmon", do: "What did you get?", more: "Tap these until they match.", choices: ["count", "skin", "potatoes", "stalks"], prompt: "Tap up here when it's right",
      },
      ...(mash ? [
        {
          id: "mash", photo: "bowl-mash", do: "Get the mash ready", prompt: "Tap when it's in the bowl",
          how: [
            "Take the mash out of the fridge. It keeps for 3 days if it went in there within 2 hours of cooking.",
            "Put it in a bowl that can go in the microwave. Add a splash of milk or water, and put a plate on top.",
            "Don't heat it yet. You do that while the asparagus cooks.",
          ],
          wrong: [["No microwave", "Heat the mash in the electric pot before you turn the pan on. Add a splash of milk, turn the dial to 2, and stir until it's steaming. Then put it in the bowl with the plate on top."]],
        },
        ready,
      ] : [
        {
          id: "pot", photo: pot + "-1", do: "Potatoes in the pot",
          how: [
            small ? "Wash about 7 small potatoes under the tap. Leave the skin on. Cut any that are bigger than a golf ball in half."
              : "Wash 2 potatoes, or 3 if they're small. Leave the skin on. Cut them in half, lay the flat side down, and cut chunks about 3 cm wide. Keep the fingertips of your other hand tucked in.",
            BASKET, COVER + " " + SALT_WATER,
          ],
        },
        boil(pot + "-boil"),
        simmer(pot + "-2", boiling, "they're ready"),
        ready,
        { waits: "potatoes", photo: pot + "-2", do: "Nothing to do", video: true, prompt: "It rings when they're ready" },
        soft(small ? "basket-small-soft" : "basket-white-drain", "potatoes", pot + "-2"),
        {
          id: "bowl", photo: small ? "bowl-small" : "bowl-white", do: "Into a bowl", heat: POT_OFF, prompt: "Tap when they're in the bowl",
          how: [
            "Turn the pot off at the wall. Leave it where it is until the water is cold.",
            "Tip the potatoes out of the basket into a big bowl.",
            "Put a plate on top of the bowl. They stay warm while you use the pan.",
          ],
        },
      ]),
      heatPan("Get the salmon ready while you wait."),
      {
        id: "dry", photo: "salmon-raw", do: "Dry the salmon", choices: ["thick"], prompt: "Tap when it's dry and salted",
        how: [
          `Take ${it} out of the packet and put ${it} on a plate.`,
          `Press ${it} dry with paper towel${crisp ? ", the skin most of all. Dry skin goes crisp, and wet skin" : " on every side. Wet fish"} sticks to the pan.`,
          "Sprinkle salt over both sides: 1 big pinch for every 100 g. The weight is on the packet. Then wash your hands with soap.",
        ],
      },
      {
        id: "salmon", photo: "pan-fish-2", do: "What happens next", prompt: "Tap when you've read it",
        how: [
          "When the salmon goes in, this page runs by itself. It beeps when there's something to do.",
          `It cooks on ${crisp ? "its skin" : "one side"} for about ${before} minutes. Don't move it${crisp ? ", so that the skin goes crisp" : ""}.`,
          "Watch its side. The pale colour climbs up from the bottom. When it's well over halfway up, it's time to flip.",
          `It gets ${after === 1 ? "1 minute" : after + " minutes"} on the other side. Then it waits on your plate while the asparagus cooks in the same pan, with the butter and garlic.`,
        ],
      },
      { ...PAN_WAIT, video: mash },
      oil(`If the salmon looks wet again, press ${it} dry with paper towel.`, "salmon goes"),
      {
        run: salmonRun(c), do: "Salmon, then asparagus",
        wrong: [["Stuck to the pan", "Wait 30 seconds. It lets go by itself when it's ready."], ["White bits on the fish", "That's protein from the fish. It's fine to eat."],
          ["It broke apart", "It tastes the same. Push the pieces together and keep going."], ["Spitting a lot", "There's water on the food. Stand back, and turn the dial down a little."],
          BLACK_BUTTER, SMOKING, FIRE],
      },
      {
        id: "plate-potatoes", photo: plates[0], do: mash ? "Mash beside it" : "Potatoes beside it",
        how: [
          `The salmon is on the plate already${crisp ? ", with its skin up so that it stays crisp" : ""}.${both ? " The second piece goes in the fridge when it has cooled." : ""}`,
          ...(mash ? [
            "Stir the mash. It should be steaming hot all the way through. If it isn't, give it another minute.",
            "Put a big spoonful next to the salmon. Press the back of the spoon into it, to make a dip for the sauce.",
          ] : [
            "If the potatoes have gone cold, microwave them for a minute.",
            "Put them next to the salmon. Press each one with a fork until it cracks open, so that it soaks up the sauce.",
          ]),
        ],
      },
      {
        id: "plate-asparagus", photo: plates[1], do: "Then the asparagus",
        how: ["Lay the stalks in the space that's left, all pointing the same way. Leave the butter in the pan, because it's your sauce."],
      },
      {
        id: "plate-sauce", photo: plates[2], do: "Lemon butter on top", prompt: "Tap to finish",
        how: [
          "Squeeze about a teaspoon of lemon into the butter that's left in the pan, and stir. Catch the pips in your other hand.",
          `Spoon it over the salmon and asparagus, and ${mash ? "into the dip in the mash" : "over the potatoes"}. You don't need any more butter.`,
          `Add some pepper, then taste the salmon. If it's bland, add a pinch of salt and more lemon.${crisp ? " You can eat the skin, or peel it off." : ""}`,
          "Check that the pan is off at the wall, and eat.",
        ],
      },
    ],
  };
}

/* ---------- The recipes ---------- */

const KITCHEN = [
  { id: "salt", group: "home", name: "Table salt" },
  { id: "oil", group: "home", name: "Cooking oil, like canola" },
  { id: "pepper", group: "home", name: "Pepper" },
  { id: "pan", group: "home", name: "Electric pan and its lid" },
  { id: "pot", group: "home", name: "Electric pot, its lid and basket" },
  { id: "knife", group: "home", name: "Sharp knife" },
  { id: "board", group: "home", name: "Chopping board" },
  { id: "bowl", group: "home", name: "Big bowl" },
  { id: "spoon", group: "home", name: "Wooden or plastic spoon" },
  { id: "towel", group: "home", name: "Paper towel" },
];
const TOOLS = "an electric pan and an electric pot, both with their lids, the pot's wire basket, a big bowl, a wooden or plastic spoon, a sharp knife, a chopping board and paper towel";
const THICK = "Match its thickest part to the line";
const WASHING_UP = ["Washing up", "Let the pot and the pan cool down first, because cold water can damage them. Pull out the plugs with the dials, which can't get wet. Wash the rest with warm soapy water and a soft sponge, and dry the hole where the dial goes in."];

const RECIPES = [
  {
    id: "steak",
    name: "Steak",
    choices: [
      { id: "count", options: [["1 steak", "Keep the other one if you got 2"], ["2 steaks", "Cook both at once"]], usual: 0 },
      { id: "thick", cm: [1, 1.5, 2, 2.5, 3, 3.5, 4], means: THICK, usual: 2.5 },
      { id: "fat", options: [["Strip of fat", "A white edge along one side"], ["No strip of fat", "No white edge"]], usual: 0 },
      { id: "done", options: [["Medium-rare", "Deep pink and juicy inside"], ["Medium", "Light pink inside"], ["Well done", "Brown all the way through"]], usual: 0 },
      { id: "stalks", options: [["Thin asparagus", "About as thick as a pencil"], ["Thick asparagus", "Closer to a finger"]], usual: 0 },
    ],
    plan: steakPlan,

    items: () => [
      { id: "steak", group: "fresh", name: "Steak", buy: "200 to 300 g, or a pack of 2", photo: "buy-steak",
        or: "Porterhouse, sirloin, scotch fillet, rump and eye fillet all work, from 1 to 4 cm thick. This page works out the time." },
      { id: "asparagus", group: "fresh", name: "Asparagus", buy: "1 bunch", photo: "buy-asparagus", or: "Broccolini. Cook it the same way." },
      { id: "potatoes", group: "fresh", name: "2 potatoes", buy: "Loose, purple if they have them", photo: "buy-potatoes", or: "Any potatoes." },
      { id: "butter", group: "keeps", name: "Butter", buy: "Smallest block", photo: "buy-butter" },
      { id: "garlic", group: "keeps", name: "Garlic", buy: "1 bulb", photo: "buy-garlic" },
      { id: "lemon", group: "keeps", name: "Lemon", buy: "1", photo: "buy-lemon" },
      ...KITCHEN,
      { id: "tongs", group: "home", name: "Tongs with plastic tips" },
      { id: "masher", group: "home", name: "Masher or big fork" },
    ],
    shopSize: [2.5, "About this thick is easiest"],

    video: { url: "https://www.youtube.com/watch?v=AmC9SmCBUj4", name: "Watch Gordon Ramsay do it (2½ min)",
      note: "He uses a stove, but the method is the same. You can leave out the thyme, and you don't need to take the steak out of the fridge early." },

    // Only on the page in words
    flavour: [
      ["Salt the steak before you do anything else.", "After about 40 minutes the salt has soaked in and the outside has dried, so it browns properly. In a hurry? Salt it right before it goes in the pan instead."],
      ["Get it deep brown all over.", "Most of the flavour is in the crust. You need a dry steak and a hot pan, and you flip it every minute."],
      ["Finish it in garlic butter.", "For the last 2 minutes, keep spooning the foaming butter over the steak."],
      ["Cook the asparagus in the same pan.", "It picks up the butter, the garlic and the brown bits."],
      ["Put butter in the mash before the milk.", "That keeps it creamy instead of gluey."],
      ["Pour the pan butter over the plate.", "With the juices from the steak stirred in, that is your sauce."],
    ],
    amounts: `A steak of 200 to 300 g, 1 bunch of asparagus, 2 medium potatoes (300 g), 50 g of butter (2 slices), 2 garlic cloves, half a lemon, 2 teaspoons of oil, about 50 ml of the potato water or milk, salt and pepper. You also need ${TOOLS}, tongs with plastic tips, and a masher or big fork.`,
    portions: {
      text: "Cook all of it, then serve half of the steak and mash with all of the asparagus. The rest is tomorrow's lunch.",
      rows: [["200 g steak", "60 g", "10 g", "950"], ["300 g steak", "80 g", "10 g", "1,100"], ["Half of a 200 g plate", "30 g", "7 g", "500"]],
      note: "Estimates from the Australian Food Composition Database.",
    },
    notes: [
      ["Is it done?", "Cut a small slit in the thickest part and look. With a thermometer, the middle should reach 54°C for medium-rare or 60°C for medium after the steak has rested for 5 minutes. A whole steak can be pink inside as long as the outside is well browned. Mince and tenderised steak can't."],
      ["Got a pack of 2?", "Cook both and eat the second one cold, or keep it raw. A raw steak lasts 3 days in the fridge or 6 months in the freezer. Move a frozen one to the fridge the night before."],
      ["Leftovers", "Put them in the fridge within 2 hours and eat them within 3 days. Eat the steak cold and thinly sliced, because reheating makes it tough. Microwave the mash with a splash of milk."],
      ["Cooking for two?", "Slice the steak on a board and serve it at the table, with the mash and asparagus on the side."],
      WASHING_UP,
    ],
  },

  {
    id: "salmon",
    name: "Salmon",
    choices: [
      { id: "count", options: [["1 piece", "Keep the other one if you got 2"], ["2 pieces", "Cook both at once"]], usual: 0 },
      { id: "skin", options: [["Skin on", "Grey and shiny on one side"], ["No skin", "Orange all over"]], usual: 0 },
      { id: "potatoes", options: [["Small potatoes", "About as big as a golf ball"], ["Normal potatoes", "You cut them into chunks"], ["Leftover mash", "From the steak, up to 3 days old"]], usual: MASH },
      { id: "stalks", options: [["Thin asparagus", "About as thick as a pencil"], ["Thick asparagus", "Closer to a finger"]], usual: 0 },
      { id: "thick", cm: [1.5, 2, 2.5, 3, 3.5, 4], means: THICK, usual: 2.5 },
    ],
    plan: salmonPlan,

    items: ({ potatoes }) => [
      { id: "salmon", group: "fresh", name: "Salmon", buy: "125 to 300 g, in 1 or 2 pieces", photo: "buy-salmon",
        or: "Any salmon pieces work, with or without skin. The skin goes crisp, so it's the better one. Frozen salmon needs a night in the fridge first." },
      { id: "asparagus", group: "fresh", name: "Asparagus", buy: "1 bunch", photo: "buy-asparagus", or: "Broccolini or green beans. Cook them the same way, and choose thick asparagus on the page." },
      potatoes === MASH ? { id: "mash", group: "fresh", name: "Mash from last time" }
        : { id: "small-potatoes", group: "fresh", name: "Small potatoes", buy: "About 7 (250 g)", photo: "buy-small-potatoes", or: "2 normal potatoes. You cut them into chunks." },
      { id: "butter", group: "home", name: "Butter, 1 slice" },
      { id: "garlic", group: "home", name: "2 pieces of garlic" },
      { id: "lemon", group: "home", name: "Half a lemon" },
      ...KITCHEN.filter(item => potatoes !== MASH || item.id !== "pot"),
      { id: "flip", group: "home", name: "Plastic egg flip" },
    ],

    video: { url: "https://www.youtube.com/watch?v=522BBAsijU0&t=393s", name: "Watch Jessica Gavin do it (2 min)",
      note: "It starts where she heats the pan. The part without skin comes straight after. She makes the sauce a little differently." },

    // Only on the page in words
    flavour: [
      ["Dry it really well.", "Wet fish sticks to the pan and steams. Dry skin goes as crisp as a chip."],
      ["Salt it by weight.", "Use 1 big pinch for every 100 g, the same as for a steak. Fish without enough salt tastes plain."],
      ["Cook it mostly on its skin.", "The skin takes the heat, so the fish above it stays juicy."],
      ["Don't move it.", "It lets go of the pan by itself when the skin is crisp."],
      ["Make the sauce in the same pan.", "The butter picks up the garlic and the brown bits. Start with a teaspoon of lemon, because too much hides the rest."],
      ["Make a dip in the mash, or crack the potatoes open.", "Then they soak up the lemon butter."],
    ],
    amounts: `125 to 300 g of salmon in 1 or 2 pieces, 1 bunch of asparagus, the mash left over from the steak or about 7 small potatoes (250 g), 1 slice of butter (25 g), 2 garlic cloves, half a lemon, 2 teaspoons of oil, salt and pepper. You also need ${TOOLS}, and a plastic egg flip.`,
    portions: {
      text: "Have half of the salmon if the piece is big, with all of the asparagus, half of the mash or potatoes and half of the sauce.",
      rows: [["140 g of salmon", "40 g", "9 g", "800"], ["280 g of salmon", "65 g", "9 g", "1,100"], ["140 g, smaller plate", "35 g", "7 g", "600"]],
      note: "With 250 g of potatoes. Leftover mash has about 2 g less fibre. Estimates from the Australian Food Composition Database.",
    },
    notes: [
      ["Is it done?", "Twist a fork in the thickest part. Cooked salmon is pale all the way through and comes apart easily. With a thermometer, that is 63°C in the middle."],
      ["Got 2 pieces, or a big one?", "Cook it all and eat the rest cold, or keep a second piece raw in the fridge for up to 3 days. Only freeze it if the packet doesn't say that it was frozen before."],
      ["Leftovers", "Put them in the fridge within 2 hours and eat them within 3 days. The salmon is good cold, broken up over the potatoes and asparagus with a squeeze of lemon."],
      WASHING_UP,
    ],
  },
];
