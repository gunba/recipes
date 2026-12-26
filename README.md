# Recipes

Simple dinners, each with a shopping list and a cooking mode that goes one step at a time and runs the timers.

**https://gunba.github.io/recipes/**

## How it works

- `recipes.js` holds the recipes and the photo credits. `index.html` draws them. There is no build step, so you can open `index.html` straight from disk.
- Pushing to `main` publishes the site through GitHub Pages, usually within a couple of minutes.
- Ticks on the shopping list, timer choices and running timers are kept in the browser. Ticks on fresh food clear themselves after two days. Ticks on food that lasts stay until you clear them.
- The screen stays on in cooking mode. Timers only ring while the page is open.
- Time at the stove is one hands-free run. A single tap starts it, each instruction fills the screen and is spoken aloud, and the next step opens by itself at the end.

## Adding a recipe

Add an entry to `RECIPES` in `recipes.js`.

| Field | What it holds |
| --- | --- |
| `id` | The address of the recipe, such as `steak-asparagus-mash` |
| `title`, `blurb`, `photo`, `facts` | The card. `photo` is a key in `PHOTOS`, and `facts` is four pairs of value and label |
| `flavour` | What makes it taste good, as pairs of what to do and why |
| `items` | Ingredients. `group` is `fresh`, `keeps` or `cupboard`; `buy` is for the shop and `use` is for the recipe. Reuse the same `id` for the same food, so that a tick carries over to the next recipe |
| `video` | Optional. `url`, `name` and `note` for a video to watch before cooking. It also shows on any step with `video: true` |
| `tools`, `portions`, `leftovers` | What you need, a smaller plate, and what to do with the rest |
| `steps` | Each has `title`, `do` and `tips`, and can have `photo`, `art` (a drawing in `img/`) and `timer` |

A `timer` has a `label`, a `prompt` and `cues`, a function that returns the instructions. Each one has `at` (seconds from the start), `do`, and `next`, which is how it is announced beforehand. `hint` adds a smaller line, and `ring: true` keeps ringing until the page is touched. `ask` adds questions, and `cues` receives the index of each answer.

Set `handsFree: true` for anything with a pan on the heat. The person cooking has greasy hands and is watching the food, so those steps must not need reading or tapping.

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

The photos come from Wikimedia Commons under Creative Commons licences. `PHOTOS` in `recipes.js` and the foot of each recipe credit the photographers.
