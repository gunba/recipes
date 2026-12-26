// The recipes on the site, in the order the front page shows them. README.md describes the fields.

const PHOTOS = {
  crust: {
    file: "crust.webp", alt: "A steak with a dark brown crust in a frying pan",
    by: "cyclonebill", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Striploin_(36101460012).jpg",
  },
  porterhouse: {
    file: "porterhouse.webp", alt: "A raw porterhouse steak with a strip of fat along one side",
    by: "Ɱ", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:StripSteak.jpg",
  },
  scotch: {
    file: "scotch-fillet.webp", alt: "Raw scotch fillet steaks with fat running through them",
    by: "Oleg Yunakov", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Raw_Texas_Roadhouse_ribeye_steaks.jpg",
  },
  asparagus: {
    file: "asparagus.webp", alt: "Bunches of green asparagus held together with bands",
    by: "Mack Male", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Asparagus_(27114073961).jpg",
  },
  mash: {
    file: "mash.webp", alt: "A bowl of creamy mash with pieces of potato skin in it",
    by: "Thriving Vegetarian", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Garlic_Wasabi_Red_Skin_Mashed_Potatoes_-_11974272144.jpg",
  },
};

// Cues for a steak that gets the given number of minutes in the pan. It is flipped every minute,
// and the butter goes in for the last two minutes (the last one if the steak is thin).
function steakCues(minutes) {
  const butter = minutes - (minutes > 4 ? 2 : 1);
  const cues = [{ at: 0, do: "Steak in. Leave it alone.", next: "" }];
  for (let m = 1; m < minutes; m++) {
    let text = "Flip it", next = "flip it";
    if (m === butter) {
      text = (m > 4 ? "Flip it." : "Flip it. Heat down to medium.") + " Butter and garlic in, and spoon it over.";
      next = "flip it and add the butter";
    } else if (m > butter) {
      text = "Flip it. Keep spooning the butter over.";
    } else if (m === 4) {
      text = "Flip it. Turn the heat down to medium.";
    }
    cues.push({ at: m * 60, do: text, next });
  }
  cues.push({ at: minutes * 60, do: "Take the steak out", next: "take it out" });
  return cues;
}

const RECIPES = [
  {
    id: "steak-asparagus-mash",
    title: "Steak, asparagus and mash",
    blurb: "Garlic butter steak, asparagus cooked in the same pan, and creamy mash. For one.",
    photo: "crust",
    facts: [["1 hour", "in total"], ["35 min", "hands-on"], ["70 g", "protein"], ["10 g", "fibre"]],

    flavour: [
      ["Salt the steak before you do anything else.", "After about 40 minutes the salt has soaked in and the outside has dried, so it browns properly."],
      ["Get it deep brown all over.", "Most of the flavour is in the crust. You need a dry steak and a hot pan, and you flip it every minute."],
      ["Finish it in garlic butter.", "For the last 2 minutes, keep spooning the foaming butter over the steak."],
      ["Cook the asparagus in the same pan.", "It picks up the butter, the garlic and the brown bits. Squeeze lemon over it at the end."],
      ["Put butter in the mash before the milk.", "That keeps it creamy instead of gluey. Then add salt until it tastes really good."],
      ["Pour the pan butter over the plate.", "Stir in the juices that ran out of the steak first. That is your sauce."],
    ],

    items: [
      { id: "steak", group: "fresh", name: "Steak", buy: "1 porterhouse or scotch fillet, 200 to 300 g", use: "200 to 300 g",
        pick: "Look for one about 2.5 cm thick. Scotch fillet has more fat running through it, so it has more flavour and is harder to overcook.",
        photos: [["porterhouse", "Porterhouse"], ["scotch", "Scotch fillet"]] },
      { id: "asparagus", group: "fresh", name: "Asparagus", buy: "1 bunch", use: "1 bunch",
        pick: "Look for firm stalks with tight, closed tips.",
        photos: [["asparagus", "Asparagus"]] },
      { id: "potatoes", group: "fresh", name: "Potatoes", buy: "2 medium, loose", use: "2 medium, about 300 g",
        pick: "Royal Blue, which has purple skin, makes good mash. Skip Nadine, because it is a salad potato." },
      { id: "butter", group: "keeps", name: "Butter", buy: "The smallest block", use: "50 g, cut into two 1 cm slices" },
      { id: "garlic", group: "keeps", name: "Garlic", buy: "1 bulb", use: "2 cloves" },
      { id: "lemon", group: "keeps", name: "Lemon", buy: "1", use: "Half" },
      { id: "salt", group: "cupboard", name: "Salt", buy: "Any kind", use: "About 3 teaspoons, mostly for the potato water" },
      { id: "oil", group: "cupboard", name: "Cooking oil", buy: "Canola, vegetable or rice bran", use: "1 teaspoon",
        pick: "Extra virgin olive oil starts to smoke sooner." },
      { id: "pepper", group: "cupboard", name: "Black pepper", buy: "Nice to have", use: "A pinch at the end" },
      { id: "milk", group: "cupboard", name: "Milk", buy: "A splash, only if you have it", use: "About 50 ml",
        pick: "You can use some of the potato water instead." },
    ],
    tools: "Frying pan, pot with a lid, tongs, sharp knife, fork or masher, paper towel.",

    portions: {
      text: "Cook all of it, then serve half of the steak and mash with all of the asparagus. Asparagus is the part that doesn't keep well. The rest is tomorrow's lunch.",
      rows: [["Full plate", "70 g", "10 g", "1,100"], ["Half plate", "35 g", "6 g", "600"]],
      note: "Estimates for a 250 g steak, from the Australian Food Composition Database.",
    },
    leftovers: "Put them in the fridge within 2 hours and eat them within 3 days. Slice the steak thinly and eat it cold in a wrap or a salad, because reheating it makes it tough. Microwave the mash with a splash of milk.",

    steps: [
      {
        title: "Salt the steak",
        do: [
          "Pat the steak dry with paper towel.",
          "Sprinkle <b>half a teaspoon of salt</b> over it. Cover both sides and the edges.",
          "Put it on a plate in the fridge, uncovered.",
        ],
        tips: ["It needs about <b>40 minutes</b>, which is how long the mash takes. Go straight to the next step.",
          "In a hurry? Leave this out, and salt the steak right before it goes in the pan."],
      },
      {
        title: "Put the potatoes on",
        do: [
          "Wash the potatoes, leave the skin on, and cut them into <b>3 cm chunks</b>.",
          "Put them in the pot, cover them with <b>cold water</b> and add 2 teaspoons of salt.",
          "Turn the heat to high. When the water boils, turn it down to a gentle bubble and cook them for <b>15 minutes</b>.",
        ],
        timer: {
          label: "Potatoes", prompt: "Press Start when the water boils.",
          cues: () => [{ at: 0, do: "Potatoes are cooking" }, { at: 15 * 60, do: "Check the potatoes with a knife", next: "check them with a knife" }],
        },
        tips: ["Go to the next step while they cook. The timer stays at the top of the screen."],
      },
      {
        title: "Get everything ready",
        do: [
          "Bend one asparagus stalk near the bottom until it <b>snaps</b>. Cut the others at the same place and throw the ends away.",
          "Squash <b>2 garlic cloves</b> with the flat side of the knife and peel off the skin.",
          "Cut <b>two 1 cm slices of butter</b>. One is for the mash and one is for the steak.",
          "Cut the lemon in half.",
          "Turn on the rangehood and open a window.",
        ],
        tips: ["The steak only takes about 6 minutes, so there is no time to chop anything once it is in the pan."],
      },
      {
        title: "Make the mash",
        photo: ["mash", "Creamy, with the skin left in"],
        do: [
          "Push a knife into the biggest chunk. The potatoes are ready when it <b>slides in easily</b>.",
          "Scoop out half a mug of the water, then drain the rest.",
          "Leave the potatoes in the hot pot, off the heat, for a minute so that they <b>steam dry</b>.",
          "Mash in <b>one slice of butter</b>. Then add hot milk or the potato water, a splash at a time, until the mash is creamy.",
          "Add salt a pinch at a time until it <b>tastes really good</b>. Put the lid on.",
        ],
        tips: ["Stop as soon as it is creamy, because too much mashing makes it gluey.", "It stays warm for about 30 minutes with the lid on."],
      },
      {
        title: "Heat the pan",
        do: [
          "Take the steak out and <b>pat it dry again</b>. Don't add more salt.",
          "Rub a teaspoon of oil over it.",
          "Put the empty pan on <b>medium-high</b> for 2 to 3 minutes. It is ready when a drop of water sizzles away at once.",
        ],
        tips: ["<b>Non-stick pan?</b> Don't heat it empty. Put the oil in the pan instead of on the steak, and heat it for 1 minute.",
          "If it smokes a lot, take the pan off the heat for 30 seconds."],
      },
      {
        title: "Cook the steak",
        photo: ["crust", "Aim for this colour"],
        do: [
          "Is there a strip of fat down one side? Hold it on that edge with the tongs for a minute.",
          "Lay it flat. Cook it for <b>6 minutes</b> and <b>flip it every minute</b>.",
          "For the last 2 minutes, turn the heat to medium and add the <b>butter and garlic</b>. Tilt the pan and keep spooning the butter over.",
        ],
        timer: {
          label: "Steak", prompt: "Press Start when the steak goes in flat.",
          ask: [
            { q: "How thick is it?", options: ["2 cm", "2.5 cm", "3 cm"], usual: 1 },
            { q: "How do you like it?", options: ["Medium-rare", "Medium", "Well done"], usual: 0 },
          ],
          cues: (thick, done) => steakCues([4, 6, 8][thick] + [0, 2, 4][done]),
        },
        tips: ["The 6 minutes is for a 2.5 cm steak cooked medium-rare. The timer works out the times for yours and tells you when to flip.",
          "Not sure that it is done? Cut a small nick in the thickest part and look. If it is too red, give it another minute.",
          "If it sticks, wait 20 seconds and try again. It lets go once it has browned.",
          "Got a thermometer? Take it out at 52°C for medium-rare or 57°C for medium.",
          "A whole steak can be pink inside as long as the outside is well browned. Mince and tenderised steak can't."],
      },
      {
        title: "Cook the asparagus",
        do: [
          "Leave the steak on a spare plate to rest for <b>5 minutes</b>.",
          "Put the asparagus in the <b>same pan, with the butter</b>, on medium-high heat. Add a pinch of salt.",
          "Roll it around every minute for <b>4 minutes</b>, or 6 if the stalks are thick. It is ready when it is bright green with brown spots and a knife goes in easily.",
          "While it cooks, run your dinner plate under hot water and dry it.",
        ],
        timer: {
          label: "Asparagus", prompt: "Press Start when the asparagus goes in.",
          ask: [{ q: "How thick are the stalks?", options: ["Like a pencil", "Like a finger"], usual: 0 }],
          cues: thick => [{ at: 0, do: "Roll it around every minute" }, { at: [4, 6][thick] * 60, do: "Check the asparagus with a knife", next: "check it with a knife" }],
        },
        tips: ["If the butter has gone black, wipe it out and use a fresh piece. Brown is good."],
      },
      {
        title: "Plate it up",
        art: ["plate.svg", "A plate seen from above, with the mash off-centre, the asparagus in a bundle beside it and the steak slices fanned against the mash"],
        do: [
          "<b>Mash</b> goes on first, a bit off-centre. Drag the back of the spoon through it to make a shallow dip.",
          "Lay the <b>asparagus</b> next to it in a neat bundle, all pointing the same way. Squeeze the lemon over it.",
          "Slice the <b>steak</b> about 1 cm thick, across the lines in the meat. Fan the slices against the mash with the pink side showing.",
          "Stir the juices from the steak into the <b>pan butter</b>. Spoon it over the steak and into the dip.",
          "Finish with a pinch of salt and some black pepper. Wipe any drips off the rim.",
        ],
        tips: ["Use your biggest plate and leave some of it empty. Extra mash can stay in the pot.",
          "Cooking for two? Slice the steak on a board and serve it at the table, with the mash and asparagus on the side."],
      },
    ],
  },
];
