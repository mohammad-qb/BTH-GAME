import {
  DragonType,
  Tile,
  TileCategory,
  WindType,
} from "../types/tile.type";

/** Traditional Mahjong glyphs (matches Premium Mahjong Betting Figma UI). */
const WIND_GLYPHS: Record<WindType, string> = {
  [WindType.EAST]: "東",
  [WindType.SOUTH]: "南",
  [WindType.WEST]: "西",
  [WindType.NORTH]: "北",
};

const DRAGON_GLYPHS: Record<DragonType, string> = {
  [DragonType.RED]: "中",
  [DragonType.GREEN]: "發",
  [DragonType.WHITE]: "白",
};

/** Set `NEXT_PUBLIC_USE_TILE_SVG=true` in `.env.local` after adding files under `public/tiles/`. */
export function customTileAssetsEnabled(): boolean {
  return process.env.NEXT_PUBLIC_USE_TILE_SVG === "true";
}

/**
 * Optional custom SVG/PNG paths. Drop files in `public/tiles/` using these names
 * to override Unicode glyphs (e.g. dragon-red.svg, wind-east.svg).
 */
export function getTileAssetPath(tile: Tile): string | null {
  if (!customTileAssetsEnabled()) return null;
  if (tile.category === TileCategory.DRAGON) {
    return `/tiles/dragon-${tile.dragonType.toLowerCase()}.svg`;
  }
  if (tile.category === TileCategory.WIND) {
    return `/tiles/wind-${tile.windType.toLowerCase()}.svg`;
  }
  if (tile.category === TileCategory.NUMBER) {
    return `/tiles/number-${tile.value}.svg`;
  }
  return null;
}

export function getTileGlyph(tile: Tile): string {
  if (tile.category === TileCategory.NUMBER) {
    return String(tile.value);
  }
  if (tile.category === TileCategory.DRAGON) {
    return DRAGON_GLYPHS[tile.dragonType];
  }
  return WIND_GLYPHS[tile.windType];
}

export function getTileGlyphStyle(tile: Tile): {
  glyph: string;
  glyphClass: string;
  tileBg: string;
  accentRing: string;
} {
  const base = {
    tileBg: "bg-gradient-to-b from-[#FAF8F5] to-[#EDE8DF]",
    accentRing: "ring-white/[0.12]",
  };

  if (tile.category === TileCategory.NUMBER) {
    return {
      ...base,
      glyph: getTileGlyph(tile),
      glyphClass: "text-[#059669] font-bold",
    };
  }

  if (tile.category === TileCategory.WIND) {
    return {
      ...base,
      glyph: getTileGlyph(tile),
      glyphClass: "text-[#B45309] font-bold",
      accentRing: "ring-[#F59E0B]/25",
    };
  }

  const dragonStyles: Record<DragonType, string> = {
    [DragonType.RED]: "text-[#DC2626]",
    [DragonType.GREEN]: "text-[#16A34A]",
    [DragonType.WHITE]: "text-[#64748B]",
  };

  return {
    ...base,
    glyph: getTileGlyph(tile),
    glyphClass: `${dragonStyles[tile.dragonType]} font-bold`,
    accentRing:
      tile.dragonType === DragonType.RED
        ? "ring-[#EF4444]/20"
        : tile.dragonType === DragonType.GREEN
          ? "ring-[#10B981]/20"
          : "ring-white/20",
  };
}
