// The recipes on the site. README.md describes the fields. Photo names refer to img/NAME.webp and img/NAME-s.webp.

// Everything at the stove, from the steak going in to the asparagus being ready. The steak is flipped every minute,
// and the butter goes in for its last two minutes (the last one if the steak is thin). The photos follow the side
// that faces up: odd flips show the first side, which has the strip of fat at the bottom.
function steakRun([thick, done, fat, stalks]) {
  const minutes = [4, 6, 8][thick] + [0, 2, 4][done], butter = minutes - (minutes > 4 ? 2 : 1);
  const cues = [];
  let at = 0, heat = .75;
  const add = (seconds, cue) => { heat = cue.heat ?? heat; cues.push({ at, ...cue, heat }); at += seconds; };

  if (fat === 0) add(60, { photo: "pan-fat", do: "Hold it on its fat", more: "Stand it up on its white edge and hold it there with the tongs. It should sizzle." });
  add(60, { photo: "pan-0", do: fat === 0 ? "Lay it flat. Leave it alone" : "Steak in. Leave it alone",
    more: "Lay it down away from you, so that the oil can't splash you. Don't touch it until the beep." });
  for (let flip = 1; flip < minutes; flip++) {
    const first = flip % 2 === 1;
    if (flip === butter) add(60, { flip: true, heat: .5, photo: first ? "pan-5" : "pan-4", do: "Flip. Butter and garlic in",
      more: "Add your second slice. Knob down to halfway. Tilt the pan and keep spooning the melted butter over the steak." });
    else if (flip > butter) add(60, { flip: true, photo: first ? "pan-5" : "pan-4", do: "Flip. Keep spooning", more: "Turn it over, then keep pouring the melted butter over it." });
    else if (flip === 4) add(60, { flip: true, heat: .5, photo: "pan-2b", do: "Flip. Heat down", more: "Turn it over with the tongs. Then turn the knob down to halfway." });
    else add(60, { flip: true, photo: flip === 1 ? "pan-1" : flip === 2 ? "pan-2" : first ? "pan-3" : "pan-2b", do: "Flip", more: "Turn it over with the tongs." });
  }
  add(40, { photo: "rest", again: "pan-5", do: "Steak out", more: `Leave it on the clean plate. Cut a small slit in the thickest part. It should be ${["deep pink", "light pink", "brown"][done]}. If it's too red, put it back and press +1 min.` });
  add(60, { photo: "pan-6", heat: .6, do: "Asparagus in", more: "Put it in the same pan. Leave the melted butter in, because it's your sauce. Add a pinch of salt and turn the knob up a little." });
  for (let m = 1; m < [4, 6][stalks]; m++) {
    add(60, m === 1
      ? { photo: "pan-6", do: "Roll it around", more: "Use the tongs. Then warm your dinner plate under the hot tap, and dry it." }
      : { photo: "pan-7", do: "Roll it around", more: "Use the tongs, so that every side cooks." });
  }
  add(30, { photo: "pan-7", heat: 0, do: "Knife slides in? Stove off", more: "Poke the thickest stalk with a small knife. If it's still hard, press +1 min." });
  return { cues, seconds: at };
}

const RECIPES = [
  {
    id: "steak-asparagus-mash",
    title: "Steak, asparagus & mash",
    photo: "plate-4",
    minutes: 65,

    // The hour on the front page. Each part is explained by the frames it names, or by the one with its own id.
    clock: [
      { id: "salt", at: 0, photo: "salted", name: "Salt the steak" },
      { id: "cut", at: 5, photo: "chop", name: "Potatoes in the pot", frames: ["cut", "water"] },
      { id: "boil", at: 11, photo: "pot-boil", name: "Boil the water" },
      { id: "simmer", at: 19, photo: "pot-2", name: "Turn it down for 15 minutes" },
      { id: "ready", at: 24, photo: "board", name: "Get the rest ready" },
      { id: "drain", at: 34, photo: "drain", name: "Drain the potatoes", frames: ["soft", "drain"] },
      { id: "mash", at: 39, photo: "pot-4", name: "Mash them" },
      { id: "heat", at: 44, photo: "pan-oil", name: "Get the pan hot" },
      { id: "steak", at: 49, photo: "pan-4", name: "Cook the steak" },
      { id: "asparagus", at: 55, photo: "pan-7", name: "Cook the asparagus", heat: .6, how: [
        "When the steak is out, put the asparagus in the same pan with a pinch of salt. Leave the melted butter in there, because it's your sauce.",
        "Roll it around with the tongs every minute, for about 4 minutes. Thick stalks take 6.",
        "It's done when a small knife slides in easily. Turn the stove off.",
      ] },
      { id: "plate", at: 60, photo: "plate-4", name: "Put it on the plate", frames: ["plate-mash", "plate-asparagus", "plate-steak", "plate-butter"] },
    ],

    items: [
      { id: "steak", group: "fresh", name: "Steak", buy: "Scotch fillet or porterhouse, 200 to 300 g", photo: "buy-steak" },
      { id: "asparagus", group: "fresh", name: "Asparagus", buy: "1 bunch", photo: "buy-asparagus" },
      { id: "potatoes", group: "fresh", name: "2 potatoes", buy: "Loose, purple if they have them", photo: "buy-potatoes" },
      { id: "butter", group: "keeps", name: "Butter", buy: "Smallest block", photo: "buy-butter" },
      { id: "garlic", group: "keeps", name: "Garlic", buy: "1 bulb", photo: "buy-garlic" },
      { id: "lemon", group: "keeps", name: "Lemon", buy: "1", photo: "buy-lemon" },
      { id: "salt", group: "home", name: "Table salt" },
      { id: "oil", group: "home", name: "Cooking oil, like canola" },
      { id: "pepper", group: "home", name: "Pepper" },
      { id: "pan", group: "home", name: "Frying pan" },
      { id: "pot", group: "home", name: "Pot with a lid" },
      { id: "tongs", group: "home", name: "Tongs" },
      { id: "knife", group: "home", name: "Sharp knife" },
      { id: "board", group: "home", name: "Chopping board" },
      { id: "masher", group: "home", name: "Masher or big fork" },
      { id: "towel", group: "home", name: "Paper towel" },
      { id: "cloth", group: "home", name: "Tea towel" },
    ],
    shopSize: [2.5, "Steak this thick all over"],

    video: { url: "https://www.youtube.com/watch?v=AmC9SmCBUj4", name: "Watch Gordon Ramsay do it (2½ min)" },

    // Each choice has a name and what it means. cm is its length, which is drawn at real size.
    picks: [
      { options: [["2 cm thick", "Hold its thickest part against the line"], ["2.5 cm thick", "Hold its thickest part against the line"], ["3 cm thick", "Hold its thickest part against the line"]], usual: 1, cm: [2, 2.5, 3] },
      { options: [["Medium-rare", "Deep pink and juicy in the middle"], ["Medium", "Light pink in the middle"], ["Well done", "Brown all the way through"]], usual: 0 },
      { options: [["Strip of fat", "A white edge along one side"], ["No strip of fat", "No white edge"]], usual: 0 },
      { options: [["Thin asparagus", "About as thick as a pencil"], ["Thick asparagus", "Closer to a finger"]], usual: 0 },
    ],

    frames: [
      {
        id: "salt", photo: "salted", do: "Salt the steak",
        how: [
          "Take the steak out of its packet. If there's a soft pad underneath, throw the pad away.",
          "Press the steak dry with paper towel. The white strip along one edge is fat, not skin. Leave it on.",
          "Put it on a plate. Sprinkle ½ teaspoon of salt over both sides and the edges. That's about 3 big pinches.",
          "Put the plate in the fridge for 40 minutes. Don't cover it.",
          "Wash your hands with soap, because raw meat carries germs.",
        ],
        onLeave: { id: "steak", minutes: 40, photo: "salted" },
      },
      {
        id: "cut", photo: "chop", do: "Cut up the potatoes", size: [3, "Chunk"],
        how: [
          "Wash 2 potatoes under the tap. Leave the skin on.",
          "Cut each one in half. Lay the flat side down, so that it can't roll.",
          "Cut the halves into chunks about 3 cm wide. Keep the fingertips of your other hand tucked in.",
        ],
      },
      {
        id: "water", photo: "pot-1", do: "Add cold water",
        how: [
          "Put the chunks in the pot. Add cold tap water until they're just covered.",
          "Add 2 teaspoons of salt. It sounds like a lot, but most of it goes down the sink.",
        ],
      },
      {
        id: "boil", photo: "pot-boil", do: "Boil the water", heat: 1,
        how: [
          "Put the pot on the stove with its lid on. Turn the knob for that burner as high as it goes. On a gas stove, push the knob in as you turn it, until the flame lights.",
          "Now there's nothing to do for about 8 minutes. Stay in the kitchen, and start checking after 5.",
          "It's boiling when big bubbles keep bursting all over the top, like this. Tilt the lid away from you when you look, because the steam is hot.",
        ],
        wrong: [["Only tiny bubbles", "It isn't boiling yet. Put the lid back on and give it a few more minutes."], ["Nothing is happening", "Check that you turned the knob for the right burner. The little picture next to each knob shows which one it is."]],
      },
      {
        id: "simmer", photo: "pot-2", do: "Turn it down to this", heat: .4,
        how: [
          "Take the lid off. Turn the knob down to just under halfway, until the bubbles are small and gentle.",
          "Let the potatoes cook like this for 15 minutes. This page counts the time, and rings when they're ready.",
        ],
        onArrive: { id: "potatoes", minutes: 15, photo: "pot-2", rings: true },
        wrong: [["Still boiling hard", "Turn the knob down a bit more. Electric stoves take a minute to cool down."], ["No bubbles", "Turn the knob up a little."], ["Foam climbing up", "Lift the pot off the heat for a moment, then turn the knob down."]],
      },
      {
        id: "ready", photo: "board", do: "Get the rest ready",
        labels: [[73, 10.5, "Garlic"], [73, 46, "Butter"], [73, 80, "Lemon"]],
        how: [
          "<b>Asparagus:</b> rinse it. Bend one stalk until it snaps, and throw away the tough end. Cut the rest at the same place.",
          "<b>Garlic:</b> pull 2 pieces off the bulb. Press each one under a mug until it cracks, then peel it.",
          "<b>Butter:</b> 2 slices, 1 cm thick. One is for the mash and one is for the steak. <b>Lemon:</b> cut in half.",
          "<b>By the stove:</b> tongs, a big spoon and a clean plate for the cooked steak. Don't use the one that held it raw.",
        ],
      },
      {
        waits: "potatoes", photo: "pot-2", do: "Nothing to do", video: true, prompt: "It rings when they're ready",
      },
      {
        id: "soft", photo: "pot-test", do: "Are they soft?", prompt: "Tap if they're soft",
        how: [
          "Push a small knife into the biggest chunk.",
          "If it slides in easily, they're cooked. If it doesn't, they need 3 more minutes.",
        ],
        rings: true, uses: "potatoes",
        notYet: { name: "Still hard", id: "potatoes", minutes: 3, photo: "pot-2", rings: true },
      },
      {
        id: "drain", photo: "drain", do: "Pour the water out", heat: 0, prompt: "Tap when the water is out",
        how: [
          "Turn the stove off. Spoon some of the hot water into a mug until it's half full, and keep it for the mash.",
          "Put the lid on with a small gap at one side. Hold the lid and the pot with a dry tea towel, and pour the water into the sink through the gap. Pour away from you, because the steam is hot.",
          "Take the lid off for a minute, so that the potatoes dry out.",
        ],
        wrong: [["You have a strainer", "Use that instead. Put it in the sink, tip everything into it, then put the potatoes back in the pot."]],
      },
      {
        id: "mash", photo: "pot-4", do: "Mash them",
        how: [
          "Add your first slice of butter. Press down with a masher or a big fork until there are no big lumps.",
          "Stir in the water that you saved, a splash at a time, until it looks like this. Hot milk is even better.",
          "Taste it. Add salt, a pinch at a time, until it tastes really good. Then put the lid on to keep it warm.",
        ],
        wrong: [["Too thick", "Add another splash."], ["Too runny", "Stir it over low heat for a minute."], ["Gluey", "Stop mashing and stir in more butter."]],
        onLeave: { id: "mash", minutes: 30, photo: "lid" },
      },
      {
        waits: "steak", photo: "salted", do: "Nothing to do", more: "The salt is still soaking into the steak.", prompt: "Tap if you can't wait",
      },
      {
        photo: "salted", do: "Your steak", more: "This sets the timing. Tap to change it.", picks: true, prompt: "Tap up here when it's right",
      },
      {
        id: "steak", photo: "pan-4", do: "What happens next", prompt: "Tap when you've read it",
        how: [
          "When the steak goes in, this page runs by itself. It beeps every minute and shows what to do.",
          "If it has a strip of white fat, hold it on that edge for the first minute. Then lay it flat.",
          "At each beep, turn it over with the tongs.",
          "For the last 2 minutes, add your second slice of butter and the garlic. Keep spooning the melted butter over it.",
          "Then it rests on the clean plate while the asparagus cooks in that pan.",
        ],
      },
      {
        id: "heat", photo: "pan-oil", do: "Get the pan hot", heat: .75, prompt: "Tap as the steak goes in",
        how: [
          "Turn on the fan above the stove and open a window. A little smoke is normal.",
          "Take the steak out of the fridge and press it dry again with paper towel.",
          "Put the pan on the stove and turn the knob three-quarters of the way up. Add 2 teaspoons of oil, and tilt the pan to spread it.",
          "Wait about 2 minutes, until the oil runs like water and shimmers.",
        ],
        wrong: [["Smoking a lot", "It's too hot. Move the pan off the heat for 30 seconds."], ["Nothing is happening", "Some electric stoves are slow. Give it another minute or two."],
          ["Flames in the pan", "Turn the stove off and cover the pan with a lid or the chopping board. Never use water, and don't move the pan. If it keeps burning, leave, close the door and call 000."]],
      },
      {
        run: steakRun, uses: "steak", do: "Steak, then asparagus",
        wrong: [["One end is thicker", "Cut the steak in two. Take the thin end out when it's done, and give the thick end another minute or two."],
          ["Smoking a lot", "Move the pan off the heat for 30 seconds."], ["Grey, not brown", "Turn the knob up a little and press the steak flat."],
          ["Stuck to the pan", "Wait 20 seconds. It lets go when it has browned."], ["Butter going black", "Move the pan off the heat. Tip the butter out and use a fresh piece."],
          ["Flames in the pan", "Turn the stove off and cover the pan with a lid or the chopping board. Never use water, and don't move the pan. If it keeps burning, leave, close the door and call 000."]],
      },
      {
        id: "plate-mash", photo: "plate-1", do: "Mash first", uses: "mash",
        how: ["Put a big spoonful of mash on the plate, a bit to one side.", "Press the back of the spoon into it to make a dip. The melted butter from the pan goes in there at the end."],
      },
      {
        id: "plate-asparagus", photo: "plate-2", do: "Asparagus beside it",
        how: ["Lay the stalks next to the mash, all pointing the same way.", "Squeeze half the lemon over them. Catch the pips in your other hand."],
      },
      {
        id: "plate-steak", photo: "plate-3", do: "Slice the steak", size: [1, "Slice"],
        how: [
          "Move the steak to the chopping board. If it left some juice on its plate, keep that.",
          "Look for the thin lines running through the meat. Cut across them, not along them, so that it's tender.",
          "Is the middle too red? Turn the stove back on and fry those slices for 30 seconds.",
          "Lean the slices against the mash, with the pink side up.",
        ],
      },
      {
        id: "plate-butter", photo: "plate-4", do: "Pan butter on top", prompt: "Tap to finish",
        how: [
          "The melted butter that's still in the frying pan is your sauce. You don't need any more butter.",
          "Tip in the juice that the steak left on its plate, and stir. If there isn't any, skip this.",
          "Spoon it over the steak and into the dip in the mash. Add a pinch of salt and some pepper, and eat.",
        ],
      },
    ],

    // Only on the page in words
    flavour: [
      ["Salt the steak before you do anything else.", "After about 40 minutes the salt has soaked in and the outside has dried, so it browns properly. In a hurry? Salt it right before it goes in the pan instead."],
      ["Get it deep brown all over.", "Most of the flavour is in the crust. You need a dry steak and a hot pan, and you flip it every minute."],
      ["Finish it in garlic butter.", "For the last 2 minutes, keep spooning the foaming butter over the steak."],
      ["Cook the asparagus in the same pan.", "It picks up the butter, the garlic and the brown bits."],
      ["Put butter in the mash before the milk.", "That keeps it creamy instead of gluey."],
      ["Pour the pan butter over the plate.", "With the juices from the steak stirred in, that is your sauce."],
    ],
    amounts: "One 200 to 300 g steak, 1 bunch of asparagus, 2 medium potatoes (300 g), 50 g of butter (2 slices), 2 garlic cloves, half a lemon, 2 teaspoons of oil, about 50 ml of the potato water or milk, salt and pepper. You also need a frying pan, a pot with a lid, tongs, a sharp knife, a chopping board, a masher or big fork, a big spoon, paper towel and a tea towel.",
    portions: {
      text: "Cook all of it, then serve half of the steak and mash with all of the asparagus. The rest is tomorrow's lunch.",
      rows: [["Full plate", "70 g", "10 g", "1,100"], ["Half plate", "35 g", "6 g", "600"]],
      note: "Estimates for a 250 g steak, from the Australian Food Composition Database.",
    },
    notes: [
      ["Is it done?", "Cut a small nick in the thickest part and look. With a thermometer, take the steak out at 52°C for medium-rare or 57°C for medium. A whole steak can be pink inside as long as the outside is well browned. Mince and tenderised steak can't."],
      ["Leftovers", "Put them in the fridge within 2 hours and eat them within 3 days. Eat the steak cold and thinly sliced, because reheating makes it tough. Microwave the mash with a splash of milk."],
      ["Cooking for two?", "Slice the steak on a board and serve it at the table, with the mash and asparagus on the side."],
    ],
  },
];
