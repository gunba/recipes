# Recipes

Dinner for someone who has never cooked. Each screen is one photo of what your pan, pot or plate should look like right now, with how to get there written underneath.

**https://gunba.github.io/recipes/**

## The design

- **The front page is the hour as a clock.** The finished plate sits in the middle, and each part sits at the minute when it happens. Tapping a part explains how to do it, and Next reads through the whole hour.
- **Everything round is a timer.** The rim of the photo empties as time runs out. Things that cook by themselves sit in the corner with rims of their own.
- **The whole screen is the button.** Tap when yours looks like the photo.
- **The stove runs by itself.** One tap starts it as the steak goes in. The photo flips when the steak should, with a flash and a short sound, and the plate opens at the end. Greasy hands never need to touch the phone.
- **Lengths are drawn at real size**, so that you can hold a steak or a chunk of potato against the screen.
- **Nothing is assumed.** The words say what to do with your hands, how long it takes, how to tell that it has worked, and what to do if it hasn't. A cooking word is only used if the page also explains it.
- **The stove's knob is drawn**, because "medium heat" means nothing the first time. It turns on the screen when yours should turn.

## How it works

- `recipes.js` holds the recipes, `index.html` draws them, and `img/` holds the photos (`NAME.webp`, with `NAME-s.webp` for small ones). There is no build step.
- Pushing to `main` publishes the site through GitHub Pages, usually within a couple of minutes.
- The browser remembers the shopping list and the dinner being cooked. Ticks on fresh food clear themselves after two days.
- The screen stays on while cooking. Timers only ring while the page is open.

## Adding a recipe

Add an entry to `RECIPES` in `recipes.js`. The page shows the first one, so showing a second one needs a way to choose.

| Field | What it holds |
| --- | --- |
| `title`, `photo`, `minutes` | The front page. `photo` is the finished plate |
| `clock` | The parts of the hour: `id`, `at` (the minute), `photo` and `name`. A part is explained by the frames listed in `frames`, or the frame with the same `id`, or its own `how`. The last one is the finished plate |
| `items` | `group` is `fresh`, `keeps` or `home`. Items with a photo are for buying. Reuse the same `id` for the same food |
| `shopSize`, `size` | A length in centimetres and its name, drawn at real size |
| `picks` | Choices that change the time at the stove. Each option is a name and what it means. `cm` gives the lengths to draw |
| `frames` | The photos to match, in order. An `id` lets `clock` refer to one |
| `flavour`, `amounts`, `portions`, `notes`, `video` | The page in words |

A frame has a `photo`, `do` (a few big words) and `how` (the steps, up to five short ones, so that they fit under the photo on a small phone). The same steps appear on the front page and on the page in words. It can also have:

- `heat`: where the stove's knob points, from 0 to 1. The names for each setting are in `KNOB` in `index.html`.
- `labels`: text placed on the photo, as percentages across and down. Small photos hide it.
- `more`: a sentence under the big words, for frames without steps.
- `wrong`: what it might look like instead, and the fix.
- `onArrive`, `onLeave`: a timer that starts in the corner. `rings: true` makes it ring.
- `waits`: the id of a timer to wait for. The frame is skipped when that timer has finished.
- `uses`: the id of a timer that this frame takes out of the corner.
- `run`: a function that takes the choices and returns the cues for the time at the stove. A cue has `at` (seconds), `photo`, `do`, `more` and `heat`. `again` is the photo to show instead when the cook asks for another minute.

Wording that has confused a first-time cook, and what to write instead:

- When something is cut up, say what each piece is for.
- When a sauce is made from what is already in the pan, say so, and say that nothing more is needed.
- When a step mentions juice, foam or smoke, say what to do if there isn't any.
- Measure and check meat at its thickest part, and say what to do when one end is thicker.
- Put the fix for undercooked meat in the steps, not only behind "Looks wrong?".
- On a step that is only waiting, say that there is nothing to do.

Photos are square, taken from straight above, with the rim of the pan, pot or plate touching all four edges.

## Where the steak method comes from

- Salting: [Serious Eats](https://www.seriouseats.com/steak-salting-tip-11981781)
- Flipping often: [Serious Eats](https://www.seriouseats.com/steak-flipping-cooking-technique-12020033) and [Gordon Ramsay's video](https://www.youtube.com/watch?v=AmC9SmCBUj4)
- Basting with butter: [Serious Eats](https://www.seriouseats.com/how-to-butter-baste-steaks-chops-fish)
- Minutes in the pan: the middle of the ranges from [Cost Cut Meats](https://costcutmeats.com.au/blogs/cooking-guides/how-to-cook-porterhouse-steak), [Carnivore Society](https://www.carnivoresociety.com.au/blogs/premium-cuts-and-cooking-guides/how-to-cook-porterhouse-steak) and [Good Food](https://www.bbcgoodfood.com/howto/guide/how-cook-perfect-steak)
- Butter before milk in the mash: [Serious Eats](https://www.seriouseats.com/mash-made-in-heaven-tips-for-making-better-mashed-potatoes)
- Potatoes that mash well: [The Good Carb](https://thegoodcarb.com.au/potato-types)
- Pink steak and food safety: [healthdirect](https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/food-safety)
- A pan on fire: [Fire and Rescue NSW](https://www.fire.nsw.gov.au/fire-safety/home-fire-safety/topics/cooking-fire-safety) and [SA Metropolitan Fire Service](https://mfs.sa.gov.au/community-safety/safety-and-education/fact-sheets/cooking-safety)
- Leftovers: [NSW Food Authority](https://www.foodauthority.nsw.gov.au/consumer/food-extra-care/leftovers)
- Protein, fibre and energy: [Australian Food Composition Database, release 3](https://www.foodstandards.gov.au/science-data/food-nutrient-databases/afcd)

The photos are computer-made. The headings are set in [Barlow Condensed](https://github.com/jpt/barlow), under the SIL Open Font License in `fonts/OFL.txt`.
