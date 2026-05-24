import { Tile, TileCategory } from "../types/tile.type";

export function formatTileLabel(tile: Tile): string {
  if (tile.category === TileCategory.NUMBER) {
    return tile.label;
  }

  if (tile.category === TileCategory.DRAGON) {
    const name =
      tile.dragonType.charAt(0) + tile.dragonType.slice(1).toLowerCase();
    return name;
  }

  const name = tile.windType.charAt(0) + tile.windType.slice(1).toLowerCase();
  return name;
}

export function getTileCategoryStyle(tile: Tile): {
  accentBorder: string;
  labelText: string;
  badgeBg: string;
} {
  switch (tile.category) {
    case TileCategory.NUMBER:
      return {
        accentBorder: "border-t-[#10B981]",
        labelText: "text-emerald-800",
        badgeBg: "bg-emerald-500/15",
      };
    case TileCategory.DRAGON:
      return {
        accentBorder: "border-t-[#EF4444]",
        labelText: "text-red-800",
        badgeBg: "bg-red-500/15",
      };
    case TileCategory.WIND:
      return {
        accentBorder: "border-t-[#F59E0B]",
        labelText: "text-amber-900",
        badgeBg: "bg-amber-500/15",
      };
  }
}
