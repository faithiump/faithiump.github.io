# Pixel kit for Deanne's portfolio

Original pixel icons and web-ready images in the pink-and-black palette from the Athena Fedin book covers.

## Palette (sampled from the book covers)

| Name | Hex | Use |
| --- | --- | --- |
| Ink | #241B1E | Page background (dark sections), outlines |
| Cocoa | #473238 | Cards on dark backgrounds |
| Mauve | #955B6B | Shadows, secondary text on light |
| Rose | #C18396 | Borders, muted accents |
| Pop Pink | #E8789A | Buttons, links, highlights |
| Blush | #E6D2DA | Light sections, outlines on dark |
| Paper | #FAF4F6 | Text on dark, light background |
| Wattys Blue | #B8C6F1 | Rare accent (award badges only) |

## Folders

- `svg/` Best for Figma and for websites. Scales to any size and stays sharp.
- `png-8x/` Large PNGs (8 times the pixel size) for Canva or slides.
- `png-1x/` Tiny originals, one image pixel per art pixel.
- `web-ready/` Book covers and portraits shrunk from 4 to 10 MB down to about 50 to 330 KB each, ready for your site.

Every icon has two versions:
- `name.svg` has dark outlines, for light backgrounds.
- `name-on-dark.svg` has blush outlines, for black backgrounds.

Icons: heart, sparkle, envelope, trophy, magnifier, phone, cursor, quill, book, window-frame, loading-bar.

## Keeping pixels crisp on a website

When you show a PNG icon larger than its real size, add this CSS so the browser doesn't blur it:

```css
.pixel { image-rendering: pixelated; }
```

SVGs stay sharp at any size, so they don't need this.

## In Figma

Drag the SVG files onto the canvas. Resize in whole multiples (16 px, 32 px, 64 px) so every art pixel stays the same size.
