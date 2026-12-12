# Portfolio Learning Notes

## Homepage

What I built:
- The pink gadget-style homepage with the avatar, hero window, awards, GiYA panel, book carousel, toolkit dock, and footer.

Important ideas:
- **CSS Grid areas:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) uses grid for the connector and toolkit sections, where children need equal tracks and alignment.
- **Data attributes:** [index.html](/C:/Users/Deanne/Documents/faithiump.github.io/index.html) uses `data-carousel` and `data-book` as hooks for JavaScript without needing page-specific class names.
- **Event listeners:** [script.js](/C:/Users/Deanne/Documents/faithiump.github.io/script.js) listens for previous and next button clicks and updates each book's position.
- **Aspect ratio:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) keeps the cover frames tied to the 16:25 book shape with `object-fit: contain`.

Try this yourself:
- Change the carousel card count or add a sixth cover, then check that the next and previous buttons still rotate through every card.

## Homepage Pixel Inspiration Update

What changed:
- The landing page now uses the warm dusk backdrop and layered central window more strongly inspired by the pixel-design reference.
- Carousel cards now use real links to matching story cards on the Writing page.
- Arrow keys and buttons both control the fan carousel.

Important ideas:
- **Keyboard events:** [script.js](/C:/Users/Deanne/Documents/faithiump.github.io/script.js) uses `keydown` so Arrow Left and Arrow Right move the carousel.
- **Page anchors:** [writing.html](/C:/Users/Deanne/Documents/faithiump.github.io/writing.html) gives each shelf card an `id`, allowing a cover link to open the exact story.
- **Cubic-bezier transitions:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) uses eased timing for smoother movement instead of a constant-speed animation.
- **Reduced-motion support:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) keeps the same layout while disabling decorative animation.

## Glass Design: Step 1 — Background

- **`mix-blend-mode: multiply`:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) blends the leaf image into the photo like translucent shadow; darker parts become more visible while transparent areas leave the photo unchanged.
- The fixed `::before` and `::after` layers keep the photo and leaves behind the page while switching to the tall mobile photo below 700px.

## Glass Design: Step 2 — Device Shell

- **`linear-gradient(...)`:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) blends several pink colors along a direction, creating a highlight-to-shadow color shift on the molded device.
- **`inset` box-shadow:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) draws shadows inside the edges; the light top and darker bottom shading make the plastic feel rounded.
- **`filter: blur(...)`:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) softens the white shine streak so it looks like reflected light instead of a hard shape.

## GiYA Case Study

What I built:
- The GiYA case-study page with project windows, problem statistics, the 4Ms, planned-stack rules, role, wins, next steps, and a CTA.

Important ideas:
- **Semantic sections:** [giya.html](/C:/Users/Deanne/Documents/faithiump.github.io/giya.html) uses named sections so the page's sections are understandable without looking at the CSS.
- **Reusable window component:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) combines `.window-bar` and `.window-body` for repeated title-bar cards.
- **Responsive grids:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) switches the GiYA summary and 4Ms layouts from one column to several columns.
- **Honest product language:** [giya.html](/C:/Users/Deanne/Documents/faithiump.github.io/giya.html) consistently says the app is planned and will perform each function.

Try this yourself:
- Change one `win-card` label and verify that it wraps correctly at both 390px and 1440px widths.

## Writing Page

What I built:
- The Athena Fedin writing page with a portrait window, Wattys stats, featured book spread, six-cover shelf, reflection, and Wattpad CTA.

Important ideas:
- **Two-column book cards:** [writing.html](/C:/Users/Deanne/Documents/faithiump.github.io/writing.html) pairs each cover with its title and meta data inside a window component.
- **Object-fit contain:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) preserves the entire 16:25 cover instead of cropping it.
- **Responsive content ordering:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) moves the hero text and avatar from stacked mobile layout to a desktop grid.
- **Explicit TODO comments:** [writing.html](/C:/Users/Deanne/Documents/faithiump.github.io/writing.html) marks every missing teaser and story hook with a comment that begins with `TODO`.

Try this yourself:
- Replace one placeholder hook with a real sentence and check that the shelf card still has enough room at 390px.

## About Page

What I built:
- The lavender-avatar About page with an intro, builder/writer split, complete toolkit, education, leadership cards, and contact CTA.

Important ideas:
- **Theming a variant:** [about.html](/C:/Users/Deanne/Documents/faithiump.github.io/about.html) uses the lavender avatar while [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) keeps the shared window structure.
- **Chip components:** [about.html](/C:/Users/Deanne/Documents/faithiump.github.io/about.html) uses `.chip` elements to show tools without pretending they are buttons.
- **Responsive two-column layout:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) places the portrait and introduction side by side only on wider screens.
- **Accessible placeholders:** [about.html](/C:/Users/Deanne/Documents/faithiump.github.io/about.html) keeps TODO comments and visibly labels missing role or CV content.

Try this yourself:
- Replace the CV `href="#"` with a real PDF path after you add a privacy-safe CV, then test that the download opens.

## 404 Page

What I built:
- The dark 404 page with a Night avatar window, a large 404 heading, an explanatory message, and a back-home button.

Important ideas:
- **A named 404 file:** [404.html](/C:/Users/Deanne/Documents/faithiump.github.io/404.html) is GitHub Pages's conventional route for missing pages.
- **Shared motion hooks:** [404.html](/C:/Users/Deanne/Documents/faithiump.github.io/404.html) uses `data-avatar`, so [script.js](/C:/Users/Deanne/Documents/faithiump.github.io/script.js) can switch it to the blink SVG.
- **Reduced-motion fallback:** [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css) disables motion and [script.js](/C:/Users/Deanne/Documents/faithiump.github.io/script.js) leaves the open avatar in place.
- **One clear recovery action:** [404.html](/C:/Users/Deanne/Documents/faithiump.github.io/404.html) gives users one obvious route back to the homepage.

Try this yourself:
- Change the 404 heading to a smaller or larger size in [style.css](/C:/Users/Deanne/Documents/faithiump.github.io/style.css), then compare 390px and 1440px layouts.
