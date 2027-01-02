# Recipes

Dinner for someone who has never cooked. Each screen is one photo of what your pan, pot or plate should look like right now, with how to get there written underneath.

**https://gunba.github.io/recipes/**

- [Steak](https://gunba.github.io/recipes/#steak), [salmon](https://gunba.github.io/recipes/#salmon) or [chicken](https://gunba.github.io/recipes/#chicken), with any sauce, greens and side
- [Beef stroganoff](https://gunba.github.io/recipes/#stroganoff)
- [Butter chicken](https://gunba.github.io/recipes/#curry)
- [Cheeseburger with garlic mushrooms](https://gunba.github.io/recipes/#burger)
- [Carbonara](https://gunba.github.io/recipes/#carbonara), with guanciale or whatever the shop has
- [Spam musubi](https://gunba.github.io/recipes/#musubi) from Hawaii, with boiled eggs and edamame

## The design

- **Every part can be swapped.** The yellow words in the title are buttons. Pick another sauce, other greens, another side, or 2 burgers instead of 1, or leave the gherkins out. The shopping list offers the same swaps, for when the shop doesn't have something. The steps, the times, the shopping list and the photo of the plate follow.
- **The front page is the hour as a clock.** The finished plate sits in the middle, and each part sits at the minute when it happens. It says when you'd eat, and how many meals the recipe makes. Tapping a part explains how to do it, and Next reads through the whole hour.
- **Everything round is a timer.** The rim of the photo empties as time runs out. Things that cook by themselves sit in the corner with rims of their own.
- **The whole screen is the button.** Tap when yours looks like the photo.
- **The time at the pan runs by itself.** One tap starts it, and then the food goes in. Each change comes with a new photo, a flash and a short sound, and the plate opens at the end. Greasy hands never need to touch the phone.
- **The next step is there before its turn.** While one step runs, the one after it is written out underneath, with the time that's left. The whole list can be read while the pan heats up. Everywhere else, a small line says what comes next.
- **It works with what the shop had.** The cook says what they bought: one or two pieces, how thick, with or without fat or skin. The steps and times follow.
- **Lengths are drawn at real size**, so that you can hold a steak or a chunk of potato against the screen.
- **It ends with the washing up.** The last screen says how to clean the cookers and what to do with the rest of the food. A dinner that leaves something has a page about heating it up.
- **Nothing is assumed.** The words say what to do with your hands, how long it takes, how to tell that it has worked, and what to do if it hasn't. A cooking word is only used if the page also explains it.
- **The dials are drawn as they look on the cookers**, turned to the right setting, because "medium heat" means nothing the first time.

## The electric pot and pan

The recipes are written for two electric cookers that stand on the bench, and not for a stove. `COOKERS` at the top of `recipes.js` holds the marks on their dials, and the lines under it say which setting each kind of cooking uses.

| [Sunbeam SKM4000DF](https://www.sunbeam.com.au/media/pdf_files/SKM4000DF_Sunbeam-DiamondForce-Skillet-User-Guide.pdf) pan, 25 cm | Temperature | Used for |
| --- | --- | --- |
| MAX | 190 to 210°C | Heating the pan, browning |
| Between MED and MAX | 150 to 175°C | Butter, greens, mushrooms, salmon, chicken, Spam |
| MED | 120 to 140°C | Sauces with cream, honey or sugar, and when it smokes |
| MIN | 50 to 70°C | Warming the pan for carbonara. It goes off again before the eggs go in |

| [Sunbeam DF4500A](https://www.manualslib.com/manual/715533/Sunbeam-Df4500.html) pot, 5 litres | Temperature | Used for |
| --- | --- | --- |
| 6 | 160°C | Boiling water with the lid on |
| 4 | 140°C | Pasta, eggs |
| 3 | 125°C | Gentle bubbles |

From their manuals: the pan needs several minutes to reach an even heat, and it can't be moved while it's hot. Metal scratches it, so checks with a knife or fork happen on a plate. The pot has a wire basket that hooks on its rim, so nobody has to pour out boiling water.

## How it works

- `recipes.js` holds the parts and the recipes, `index.html` draws them, and `img/` holds the photos (`NAME.webp`, with `NAME-s.webp` for small ones). There is no build step.
- Pushing to `main` publishes the site through GitHub Pages, usually within a couple of minutes.
- An address is `#recipe/page`, such as `#salmon/shop`. A page is `cook`, `shop`, `words`, a part of the hour, or `later` for heating up what was kept.
- The browser remembers the recipe, the choices, the shopping list and the dinner being cooked. A dinner that has been started keeps its own choices, so that swapping a part on the front page doesn't change it. Ticks on fresh food clear themselves after two days.
- The screen stays on while cooking. Timers only ring while the page is open.

## The parts of a dinner

`recipes.js` starts with the steps that recipes share. After that come the parts:

- `GREENS` and `SIDES`: how each one is prepared, cooked and served, its layer on the plate, what to buy, and its grams of protein, grams of fibre and Calories.
- `SAUCES`: the same for the sauces. `addSauce` holds their steps at the pan.
- `MEATS`: how to dry, cook and check the steak, the salmon and the chicken. The minutes for each thickness are above it.
- `BURGERS`: how many burgers to make. The second one can be for the fridge, for somebody else, or for the same bun.
- `PLATES`, `PORK` and `CHEESES`: how much carbonara to make, and what the shop had for it. The amounts for half a plate, 1 plate and 2 plates are in lists next to them.
- `MUSUBI` and `YOLK`: how many meals of Spam musubi to make, and how long each kind of yolk takes. A whole tin makes 4 meals, and half of them go in the freezer.
- `meatPlan` puts a meat, a sauce, greens and a side together into one dinner. The other dinners have a plan of their own, and take their greens and side from the same lists.

Greens cook in the pan after the meat, in the same butter. When mushrooms or a sauce need the pan, the greens go in the microwave, as late as they can, so that they're still hot on the plate. Edamame come frozen in their pods, and always go in the microwave. Without mushrooms to wait for, that's just before the oil goes in the pan. A side that is boiled in the pot starts first, because the pot and the pan aren't used at the same time.

Vegetables are cut first and raw meat last, while the pan heats up. Then nothing else touches its board, and the salt has no time to draw out water. Sauces are measured before the pan is on, so that they only have to be tipped in.

## Adding a recipe

Add an entry to `RECIPES`, at the end of `recipes.js`.

| Field | What it holds |
| --- | --- |
| `name` | One or two words for the button on the front page |
| `slots` | The options for each part that can be swapped, such as `sauce`, `greens` and `side`, or `burgers` and `plates` for how many. An option with the id `none` leaves the part out |
| `usual` | What each part starts on. It can be a function of the parts before it, so that soy and honey comes with rice |
| `choices` | What the cook may have bought or wants. A choice has `options` (a name and what it means), `cm` (thicknesses, drawn at real size) or `min` (minutes, such as the ones on a packet), and `usual` is what it starts on. `says` puts it in words when its name doesn't fit in a sentence |
| `plan` | A function that takes the parts and the choices, by `id`, and returns `schedule(title, frames)`. An option arrives as its number, a thickness in centimetres, and minutes as they are. A choice may add or remove frames, but only after the frame that asks for it. The plan can also have `later`, a page about heating up what was kept, made with `leftovers`. The front page links to it |
| `items` | A function that returns the shopping list. `group` is `fresh`, `keeps` or `home`. Items with a photo are for buying, `or` says what to get if the shop doesn't have it, and `slot` names the part that it belongs to. Reuse the same `id` for the same food |
| `makes` | A function that returns how many meals it makes |
| `amounts`, `food` | Functions that return what goes in, and the grams of protein, grams of fibre and Calories of one meal |
| `from` | A function that returns whose recipes it comes from: for each one its name, its address and what it was used for. `sources` adds the ones of the sauce, the greens, the side and the leftovers |
| `shopSize` | A length in centimetres and its name, drawn at real size on the shopping list |
| `flavour`, `small`, `notes`, `video` | The page in words. `flavour` is a function, and `small` says what to do for a small dinner |

`title` is a list: the name of the dish, then its parts, such as `["Steak", {slot: "sauce"}, {slot: "greens"}]`. The name can be a slot too, such as `{slot: "burgers"}`.

`schedule` works out the clock from the minutes that each frame takes (`takes`) and the timers that it waits for. A frame or a cue with a `spot` starts a new photo on the clock. `spot` is its name, or `{id, name, photo}`, with `frames` or `how` when the frames that follow don't explain it. The last one is the finished plate. When two photos would be too close, the second one joins the first.

`frames` are the photos to match, in order. A frame has a `photo`, `do` (a few big words) and `how` (the steps, up to five short ones, so that they fit under the photo on a small phone). The same steps appear on the front page and on the page in words. It can also have:

- `heat`: which cooker, and the setting on its dial. 0 is off at the wall.
- `choices`: the ids of the choices to ask for here.
- `size`: a length in centimetres and its name, drawn at real size.
- `labels`: text placed on the photo, as percentages across and down. Small photos hide it.
- `more`: a sentence under the big words, for frames without steps.
- `ahead`: a button that lists every step at the pan, or the rest of the steps if the pan is done.
- `wrong`: what it might look like instead, and the fix.
- `onArrive`, `onLeave`: a timer that starts in the corner. With `rings: true` it rings when it ends, and a tap on it leads to the frame that uses it.
- `waits`: the id of a timer to wait for. It can have `how` too, if there's something to do meanwhile. It rings when the timer ends, and the frame is skipped if that has already happened.
- `uses`: the id of a timer that this frame takes out of the corner.
- `takes`, `spot`: for `schedule`, above.
- `run`: the time at the pan, made with `timeline`. A cue has `photo`, `do`, `more` and `heat`. `again` is the photo and heat to show instead when the cook asks for another minute. Each cue is also shown as the next step while the one before it runs, so it has to make sense on its own.

Wording that has confused a first-time cook, and what to write instead:

- When something is cut up, say what each piece is for.
- When a sauce is made from what is already in the pan, say so, and say that nothing more is needed.
- When a step mentions juice, foam or smoke, say what to do if there isn't any.
- Measure and check meat at its thickest part, and say what to do when one end is thicker.
- Put the fix for undercooked meat in the steps, not only behind "Looks wrong?".
- On a step that is only waiting, say that there is nothing to do.
- Put everything that goes in the pan in the big words. Garlic that was only in the small text got missed.
- When something gets trimmed, say how much comes off and what to do with the rest. "The dry end" of a stalk means nothing when the mushrooms are fresh.
- When a dish is simpler than people expect, say that nothing else goes in. A burger is only mince.
- Name the setting on the cook's own dial. "Three-quarters up" is a different heat on every cooker.
- Reading takes time too. A step with a clock gets one job in about 25 words, and at least 30 seconds if there's something to do. Checking the food and turning the pan off are two steps.
- Say where each thing goes when it's cut, so that the board is free for the next one.
- Say when to wash hands: after raw meat, and before the fridge, the oil bottle or the phone.
- Say which bowl goes in the microwave, for how long, and how many presses of +30s that is. When it holds the greens already, say to take them out first.

Photos are square, taken from straight above, with the rim of the pan, pot or plate touching all four edges. A photo can also be a list of layers, from the bottom up. Plates are drawn that way: `plate`, then a see-through layer for each part (`on-steak`, `on-mash`, `on-asparagus`), so that every mix has a photo. Chopping boards work the same, with `board-empty` and `b-` layers.

## Where the recipes come from

Every dinner names its recipes at the end of its page in words, under "Where it comes from", with a link to each one and what it was used for. They're in `from` in `recipes.js`: on the meats, sauces, greens and sides, and in the recipes themselves.

What isn't from a recipe was worked out for this page:

- The minutes in this pan. For steak, salmon and chicken they come from a heat model of the pan, which matches [Mäkidal's table](https://makidal.com.au/learn/how-to-cook-the-perfect-steak) for a hotter one. They haven't been checked with a thermometer.
- The minutes for 2 mugs of rice in the microwave, and for musubi that are still frozen.
- The order of the steps, so that one cooker runs at a time and everything is hot at the end.
- The amounts for one plate, scaled down from recipes for four. The garlic mushrooms get more butter than their recipe, because that butter is also the sauce.

The steak, the salmon and the burger have been cooked from this page so far. Everything else has only been read and checked.

For more than one dinner:

- Salting each side of a burger just before it cooks: [America's Test Kitchen](https://www.americastestkitchen.com/how-tos/6586-when-to-salt-burgers)
- Nothing but beef in a burger: [Serious Eats](https://www.seriouseats.com/the-burger-labs-top-ten-tips-for-better-burgers)
- Butter before milk in the mash: [Serious Eats](https://www.seriouseats.com/mash-made-in-heaven-tips-for-making-better-mashed-potatoes), and potatoes that mash well: [The Good Carb](https://thegoodcarb.com.au/potato-types)
- An opened tin: [Food Standards Australia New Zealand](https://www.foodstandards.gov.au/consumer/prevention-of-foodborne-illness/cannedfoods) says to keep the rest in a container in the fridge, and [Spam](https://www.spam-ph.com/faq/) says to eat it within a few days
- Tasting edamame before any salt goes on: [the label](https://www.woolworths.com.au/shop/productdetails/732365/wel-pac-edamame-salted-frozen) of the ones in the shops says that they're salted
- Half a packet of rice at a time: [the label](https://www.coles.com.au/product/4854380) says to heat it only once, and to use an opened packet within 1 or 2 days
- When meat and fish are cooked: [NSW Food Authority](https://www.foodauthority.nsw.gov.au/consumer/food-safety-home/cooking-temperatures), [Food Safety Information Council](https://www.foodsafety.asn.au/safe-cooking-temperatures) and [healthdirect](https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/food-safety)
- Egg that's only just cooked, and who should skip it: [NSW Food Authority](https://www.foodauthority.nsw.gov.au/consumer/food-extra-care/eggs-enjoy-safely/higher-risk-dishes)
- Keeping a cooked burger: [USDA](https://ask.usda.gov/s/article/Can-I-refrigerate-or-freeze-leftover-cooked-hamburgers)
- A pan on fire: [Fire and Rescue NSW](https://www.fire.nsw.gov.au/fire-safety/home-fire-safety/topics/cooking-fire-safety) and [SA Metropolitan Fire Service](https://mfs.sa.gov.au/community-safety/safety-and-education/fact-sheets/cooking-safety)
- Keeping raw meat and fish: [CSIRO](http://www.csiro.au/en/research/production/food/Refrigerating-foods) and [NSW Government](https://www.nsw.gov.au/health-and-wellbeing/healthy-living/healthy-eating/making-food-last-longer)
- Leftovers: [NSW Food Authority](https://www.foodauthority.nsw.gov.au/consumer/food-extra-care/leftovers) says 3 days in the fridge, and 2 for cooked rice and pasta. The minutes for heating them are worked out for one plate at 800 W, and nobody has tried them yet.
- Protein, fibre and energy: [Australian Food Composition Database, release 3](https://www.foodstandards.gov.au/science-data/food-nutrient-databases/afcd), [the label](https://www.coles.com.au/product/spam-classic-ham-340g-118521) for Spam, and the [USDA](https://fdc.nal.usda.gov/food-details/168411/nutrients) for edamame

The photos are computer-made. The headings are set in [Barlow Condensed](https://github.com/jpt/barlow), under the SIL Open Font License in `fonts/OFL.txt`.
