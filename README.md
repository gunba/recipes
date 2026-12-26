# Recipes

Dinner without a recipe to read. Each screen is one photo of what your pan, pot or plate should look like right now, and you make yours match.

**https://gunba.github.io/recipes/**

## The design

- **The front page is the hour as a clock.** The finished plate sits in the middle, and each part sits at the minute when it happens.
- **Everything round is a timer.** The rim of the photo empties as time runs out. Things that cook by themselves sit in the corner with rims of their own.
- **The whole screen is the button.** Tap when yours looks like the photo.
- **The stove runs by itself.** One tap starts it as the steak goes in. The photo flips when the steak should, with a flash and a short sound, and the plate opens at the end. Greasy hands never need to touch the phone.
- **Lengths are drawn at real size**, so that you can hold a steak or a chunk of potato against the screen.
- **Words stay short.** The full text is on its own page for reading beforehand.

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
| `clock` | The parts of the hour, as minute, photo and what happens |
| `items` | `group` is `fresh`, `keeps` or `home`. Items with a photo are for buying. Reuse the same `id` for the same food |
| `shopSize`, `size` | A length in centimetres and its name, drawn at real size |
| `picks` | Choices that change the time at the stove |
| `frames` | The photos to match, in order |
| `flavour`, `amounts`, `portions`, `notes`, `video` | The page in words |

A frame has a `photo`, `do` (a few big words), `more` (a sentence or two), `labels` (text placed on the photo, as percentages across and down) and `words` (the full instruction for the page in words). It can also have:

- `wrong`: what it might look like instead, and the fix.
- `onArrive`, `onLeave`: a timer that starts in the corner. `rings: true` makes it ring.
- `waits`: the id of a timer to wait for. The frame is skipped when that timer has finished.
- `uses`: the id of a timer that this frame takes out of the corner.
- `run`: a function that takes the choices and returns the cues for the time at the stove.

Photos are square, taken from straight above, with the rim of the pan, pot or plate touching all four edges.

## Where the steak method comes from

- Salting: [Serious Eats](https://www.seriouseats.com/steak-salting-tip-11981781)
- Flipping often: [Serious Eats](https://www.seriouseats.com/steak-flipping-cooking-technique-12020033) and [Gordon Ramsay's video](https://www.youtube.com/watch?v=AmC9SmCBUj4)
- Basting with butter: [Serious Eats](https://www.seriouseats.com/how-to-butter-baste-steaks-chops-fish)
- Minutes in the pan: the middle of the ranges from [Cost Cut Meats](https://costcutmeats.com.au/blogs/cooking-guides/how-to-cook-porterhouse-steak), [Carnivore Society](https://www.carnivoresociety.com.au/blogs/premium-cuts-and-cooking-guides/how-to-cook-porterhouse-steak) and [Good Food](https://www.bbcgoodfood.com/howto/guide/how-cook-perfect-steak)
- Butter before milk in the mash: [Serious Eats](https://www.seriouseats.com/mash-made-in-heaven-tips-for-making-better-mashed-potatoes)
- Potatoes that mash well: [The Good Carb](https://thegoodcarb.com.au/potato-types)
- Pink steak and food safety: [healthdirect](https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/food-safety)
- Leftovers: [NSW Food Authority](https://www.foodauthority.nsw.gov.au/consumer/food-extra-care/leftovers)
- Protein, fibre and energy: [Australian Food Composition Database, release 3](https://www.foodstandards.gov.au/science-data/food-nutrient-databases/afcd)

The photos are computer-made. The headings are set in [Barlow Condensed](https://github.com/jpt/barlow), under the SIL Open Font License in `fonts/OFL.txt`.
