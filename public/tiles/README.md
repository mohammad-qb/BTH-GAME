# Custom Mahjong tile icons (optional)

By default, tiles use traditional Unicode glyphs (東南西北 / 中發白 / 1–9).

To use your own artwork (e.g. exported from [the Figma UI](https://gadget-file-40934595.figma.site/)), add SVG or PNG files here:

| File | Tile |
|------|------|
| `dragon-red.svg` | Red dragon (中) |
| `dragon-green.svg` | Green dragon (發) |
| `dragon-white.svg` | White dragon (白) |
| `wind-east.svg` | East (東) |
| `wind-south.svg` | South (南) |
| `wind-west.svg` | West (西) |
| `wind-north.svg` | North (北) |
| `number-1.svg` … `number-9.svg` | Number tiles (optional) |

Recommended: **SVG**, ~48×64px viewBox, transparent background.

Then add to `.env.local`:

```
NEXT_PUBLIC_USE_TILE_SVG=true
```

If a file is missing, that tile falls back to Unicode glyphs automatically.
