// The recipes on the site. README.md describes the fields. Photo names refer to img/NAME.webp and img/NAME-s.webp.

// Everything at the stove, from the steak going in to the asparagus being ready. The steak is flipped every minute,
// and the butter goes in for its last two minutes (the last one if the steak is thin). The photos follow the side
// that faces up: odd flips show the first side, which has the strip of fat at the bottom.
function steakRun([thick, done, fat, stalks]) {
  const minutes = [4, 6, 8][thick] + [0, 2, 4][done], butter = minutes - (minutes > 4 ? 2 : 1);
  const cues = [];
  let at = 0;
  const add = (seconds, cue) => { cues.push({ at, ...cue }); at += seconds; };

  if (fat === 0) add(60, { photo: "pan-fat", do: "Hold it on its fat", words: "Steak in. Hold it on its strip of fat with the tongs." });
  add(60, fat === 0
    ? { photo: "pan-0", do: "Lay it flat. Leave it alone", words: "Now lay it down flat, and leave it alone." }
    : { photo: "pan-0", do: "Steak in. Leave it alone", words: "Steak in, flat. Then leave it alone." });
  for (let flip = 1; flip < minutes; flip++) {
    const first = flip % 2 === 1;
    if (flip === butter) add(60, { flip: true, photo: first ? "pan-5" : "pan-4", do: "Flip. Butter and garlic in", more: "Heat to medium. Keep spooning it over.",
      words: "Flip. Turn the heat to medium. Butter and garlic in, and keep spooning the butter over the steak." });
    else if (flip > butter) add(60, { flip: true, photo: first ? "pan-5" : "pan-4", do: "Flip. Keep spooning", words: "Flip. Keep spooning." });
    else if (flip === 4) add(60, { flip: true, photo: "pan-2b", do: "Flip. Heat to medium", words: "Flip. Turn the heat down to medium." });
    else add(60, { flip: true, photo: flip === 1 ? "pan-1" : flip === 2 ? "pan-2" : first ? "pan-3" : "pan-2b", do: "Flip", words: "Flip." });
  }
  add(20, { photo: "rest", do: "Steak out", more: "Too red inside? Put it back and press +1 min.", words: "Steak out. Put it on a plate to rest." });
  add(60, { photo: "pan-6", do: "Asparagus in", more: "Pinch of salt. Heat up a little.", words: "Asparagus in, with a pinch of salt. Turn the heat up a little." });
  for (let m = 1; m < [4, 6][stalks]; m++) {
    add(60, m === 1
      ? { photo: "pan-6", do: "Roll it around", more: "Then run your dinner plate under hot water and dry it.", words: "Roll the asparagus around. Then run your dinner plate under hot water, and dry it." }
      : { photo: "pan-7", do: "Roll it around", words: "Roll the asparagus around." });
  }
  add(30, { photo: "pan-7", do: "Knife slides in? Stove off", words: "Check the asparagus. If a knife goes in easily, turn the stove off." });
  return { cues, seconds: at };
}

const RECIPES = [
  {
    id: "steak-asparagus-mash",
    title: "Steak, asparagus & mash",
    photo: "plate-4",
    minutes: 60,

    // Where each part falls in the hour: [minute, photo, what happens]
    clock: [
      [0, "salted", "Salt the steak"],
      [6, "pot-1", "Potatoes on"],
      [16, "pot-2", "Boil them for 15 minutes"],
      [23, "board", "Get the rest ready"],
      [32, "pot-4", "Mash"],
      [38, "pan-empty", "Get the pan hot"],
      [44, "pan-4", "Steak, for about 6 minutes"],
      [51, "pan-7", "Asparagus, in the same pan"],
    ],

    items: [
      { id: "steak", group: "fresh", name: "Steak", buy: "Scotch fillet or porterhouse, 200 to 300 g", photo: "buy-steak" },
      { id: "asparagus", group: "fresh", name: "Asparagus", buy: "1 bunch", photo: "buy-asparagus" },
      { id: "potatoes", group: "fresh", name: "2 potatoes", buy: "Loose, purple if they have them", photo: "buy-potatoes" },
      { id: "butter", group: "keeps", name: "Butter", buy: "Smallest block", photo: "buy-butter" },
      { id: "garlic", group: "keeps", name: "Garlic", buy: "1 bulb", photo: "buy-garlic" },
      { id: "lemon", group: "keeps", name: "Lemon", buy: "1", photo: "buy-lemon" },
      { id: "salt", group: "home", name: "Salt" },
      { id: "oil", group: "home", name: "Cooking oil" },
      { id: "pepper", group: "home", name: "Pepper" },
      { id: "pan", group: "home", name: "Frying pan" },
      { id: "pot", group: "home", name: "Pot with a lid" },
      { id: "tongs", group: "home", name: "Tongs" },
      { id: "towel", group: "home", name: "Paper towel" },
    ],
    shopSize: [2.5, "Steak this thick"],

    video: { url: "https://www.youtube.com/watch?v=AmC9SmCBUj4", name: "Watch Gordon Ramsay do it (2½ min)" },

    picks: [
      { options: ["2 cm thick", "2.5 cm thick", "3 cm thick"], usual: 1 },
      { options: ["Medium-rare", "Medium", "Well done"], usual: 0 },
      { options: ["Strip of fat", "No strip of fat"], usual: 0 },
      { options: ["Thin asparagus", "Thick asparagus"], usual: 0 },
    ],

    frames: [
      {
        photo: "salted", do: "Salt the steak", more: "Pat it dry first. Then put it in the fridge, uncovered, and wash your hands.",
        labels: [[50, 77, "½ teaspoon of salt, both sides and the edges"]],
        words: "Pat the steak dry, then sprinkle half a teaspoon of salt over both sides and the edges. Put it in the fridge, uncovered. It needs about 40 minutes, which is how long the mash takes.",
        onLeave: { id: "steak", minutes: 40, photo: "salted" },
      },
      {
        photo: "pot-1", do: "Potatoes in cold water", more: "Turn the heat to high. Tap when it bubbles.", prompt: "Tap when it bubbles",
        labels: [[50, 15, "Washed, skin on, 3 cm chunks"], [50, 84, "2 teaspoons of salt"]],
        size: [3, "Chunk"],
        words: "Wash the potatoes, leave the skin on, and cut them into 3 cm chunks. Cover them with cold water, add 2 teaspoons of salt, and turn the heat to high until it bubbles.",
      },
      {
        photo: "pot-2", do: "Turn it down to this", more: "A gentle bubble for 15 minutes. The clock has started.",
        words: "Turn the heat down until the water bubbles gently, and cook the potatoes for 15 minutes.",
        onArrive: { id: "potatoes", minutes: 15, photo: "pot-2", rings: true },
        wrong: [["Boiling hard", "Turn it down. Hard boiling breaks the potatoes up."], ["No bubbles", "Turn it up a little."]],
      },
      {
        photo: "board", do: "Get these ready",
        labels: [[33, 53, "Bend one until it snaps. Cut the rest there"], [73, 10.5, "Squash 2 and peel"], [73, 46, "2 slices"], [73, 80, "Half"]],
        size: [1, "Butter slice"],
        words: "Do this while the potatoes cook. Bend one asparagus stalk until it snaps, and cut the rest at the same place. Squash 2 garlic cloves and peel them. Cut 2 slices of butter, 1 cm thick. Cut the lemon in half.",
      },
      {
        waits: "potatoes", photo: "pot-2", do: "Nothing to do", video: true, prompt: "It rings when they're ready",
      },
      {
        photo: "pot-3", do: "Knife slides in? Drain them", more: "Save half a mug of the water first. Then leave them in the hot pot for a minute to dry.",
        words: "Check the potatoes. If a knife slides in easily, save half a mug of the water and drain the rest. Leave the potatoes in the hot pot for a minute, so that they dry out.",
        rings: true, uses: "potatoes",
        notYet: { name: "Still hard", id: "potatoes", minutes: 3, photo: "pot-2", rings: true },
      },
      {
        photo: "pot-4", do: "Mash until it looks like this", more: "Salt it until it tastes really good. Then put the lid on.",
        labels: [[50, 17, "1 slice of butter first"], [50, 82, "Then splashes of hot milk, or the water you saved"]],
        words: "Mash in one slice of butter first. Then add hot milk, or the water you saved, a splash at a time, until it looks like this. Add salt until it tastes really good. Then put the lid on to keep it warm.",
        wrong: [["Too thick", "Add another splash."], ["Too runny", "Stir it over low heat for a minute."], ["Gluey", "Stop mashing and stir in more butter."]],
        onLeave: { id: "mash", minutes: 30, photo: "lid" },
      },
      {
        waits: "steak", photo: "salted", do: "Nothing to do", more: "The salt is still soaking into the steak.", prompt: "Tap if you can't wait",
      },
      {
        photo: "pan-empty", do: "Get the pan hot", more: "Rangehood on, window open. Dry the steak again and rub a teaspoon of oil on it. Pan on medium-high.",
        labels: [[50, 66, "Ready when a drop of water skitters"]],
        picks: true, prompt: "Tap as the steak goes in",
        words: "Turn on the rangehood and open a window. Dry the steak again, and rub a teaspoon of oil on it. Put the empty pan on medium-high for 2 to 3 minutes, until a drop of water skitters across it.",
        wrong: [["Non-stick pan", "Don't heat it empty. Put the oil in the pan instead of on the steak, and heat it for 1 minute."], ["Smoking a lot", "It is too hot. Take it off the heat for 30 seconds."]],
      },
      {
        run: steakRun, uses: "steak", do: "Steak, then asparagus",
        wrong: [["Smoking a lot", "Take the pan off the heat for 30 seconds."], ["Grey, not brown", "Turn the heat up a little and press the steak flat."],
          ["Stuck to the pan", "Wait 20 seconds. It lets go when it has browned."], ["Butter going black", "Pan off the heat. Tip the butter out and use a fresh piece."]],
      },
      {
        photo: "plate-1", do: "Mash first", more: "A bit off-centre. Drag a spoon through it to make a dip.", uses: "mash",
        words: "Mash goes on the plate first, a bit off-centre. Drag the back of a spoon through it to make a dip.",
      },
      {
        photo: "plate-2", do: "Asparagus beside it", more: "All pointing the same way. Squeeze the lemon over it.",
        words: "Asparagus goes beside it, all pointing the same way. Squeeze the lemon over it.",
      },
      {
        photo: "plate-3", do: "Slice and fan the steak", more: "Cut across the lines in the meat. Pink side up.",
        size: [1, "Slice"],
        words: "Slice the steak about a centimetre thick, across the lines in the meat. Fan it against the mash, with the pink side up.",
        wrong: [["Too red", "Put the slices back in the hot pan for 20 seconds."]],
      },
      {
        photo: "plate-4", do: "Butter over everything", more: "Stir in the juices from the steak's plate first. A pinch of salt, some pepper, and eat.",
        prompt: "Tap to finish",
        words: "Stir the juices from the steak's plate into the pan butter. Spoon it over the steak and into the dip. A pinch of salt, some pepper, and eat.",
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
    amounts: "One 200 to 300 g steak, 1 bunch of asparagus, 2 medium potatoes (300 g), 50 g of butter, 2 garlic cloves, half a lemon, 1 teaspoon of oil, about 50 ml of milk or potato water, salt and pepper. You also need a frying pan, a pot with a lid, tongs, a sharp knife, a fork or masher, and paper towel.",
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
