## Shinsei Crates

新生 means rebirth. Shinsei Crates is a premium anime subscription box I'm building from Lahore. I run it alone, so the brand has to run on systems, not on me redesigning things by hand. This repository holds those systems.

**Live store:** [shinseicrates.store](https://shinseicrates.store)

![The Shinsei carousel set, rendered from one template](carousel/carousel-overview.jpg)

---

**What's in here**

| Folder | What it is |
|---|---|
| [`carousel/`](carousel) | A template engine that renders all 21 Instagram carousel slides from one data file, fits the type and checks every layout before saving. |
| [`store/`](store) | The source of shinseicrates.store: a single page, no framework, with the crate builder for all three tiers. |
| [`kit/`](kit) | The logo kit: 13 marks in SVG, PDF and PNG, with usage rules. |

**The carousel engine**

Changing a price or a line of copy used to mean fixing it on every slide by hand. Now the copy lives in one JSON file and one command rebuilds the whole set. The script also refuses to save a slide where text runs outside the frame or two blocks collide, which is exactly the kind of error that slips through when you design 21 slides by hand. [How it works →](carousel)

**The idea behind the brand**

Most anime merch boxes look like a toy aisle. Shinsei goes the other way: an editorial, almost archival look, closer to a Japanese print house than a fan shop. The kanji leads, the wordmark follows, and the colours come from lacquer and gold leaf instead of neon.

| Colour | Hex |
|---|---|
| Ink | `#1A0907` |
| Crimson | `#5A1A14` |
| Crimson Deep | `#8B0000` |
| Gold | `#D4A64A` |
| Cream | `#F5F0E8` |

---

Built by [AbuBakar Aqeel](https://github.com/abubakaraqeel) · @shinseicrates
