## Carousel engine

One template, one data file, 21 Instagram slides. Each tier (Chibi, Shōnen, Otaku) gets a seven-slide carousel at 1080 × 1350.

![All 21 slides](carousel-overview.jpg)

**Why it exists**

The constraint for Shinsei was never ideas. It was shipping the same quality every week without redesigning by hand. Editing copy in a design tool means fixing the same spacing 21 times and missing one. Here the copy lives in `slides.json`, the design lives in `template.html`, and the render script makes every slide from the two.

**What the script does for you**

- **Fits every headline.** If a line is too long for its slot, the type steps down until it fits on the allowed number of lines.
- **Checks the layout before saving.** Every text block has to sit inside the gold frame, and no two blocks can overlap. The script prints the slide and the problem if either rule breaks, and exits with an error.
- **Keeps the brand locked.** Palette, type, frame, wordmark and footer come from the template, so no slide can drift.

```
slides.json     the copy for all three tiers
template.html   the design: palette, type, frame, four slide layouts
render.mjs      renders every slide and checks the layout
fonts/          Cormorant Garamond, Space Mono, Hanken Grotesk, Noto Serif JP (subset)
output/         the rendered slides
```

**Run it**

You need Node.js and Google Chrome.

```
npm install
npm run render            # all three tiers
npm run render -- otaku   # one tier
```

**Slide types**

| Type | Used for |
|---|---|
| `cover` | tier name in kana and Latin, tagline, price |
| `what` | the one-line idea of the tier, with its key number |
| `step` | the four ordering steps, each with tags |
| `cta` | the closing slide with the store link |

Add `"theme": "cream"`, `"crimson"` or `"red"` to any slide to change its ground. The default is ink.

The fonts are under the SIL Open Font License.
