import { DragonType, Tile, TileCategory, WindType } from "../types/tile.type";
import { SpecialTileValues } from "../types/game.type";
import { shuffle } from "./shuffle";

export function createDeck(): Tile[] {
  const numberTiles: Tile[] = Array.from({ length: 9 }, (_, index) => {
    const value = index + 1;

    return {
      id: `number-${value}`,
      label: `${value}`,
      category: TileCategory.NUMBER,
      value,
    };
  });

  const dragonTiles: Tile[] = Object.values(DragonType).map((dragon) => ({
    id: `dragon-${dragon}`,
    label: `${dragon} Dragon`,
    category: TileCategory.DRAGON,
    dragonType: dragon,
  }));

  const windTiles: Tile[] = Object.values(WindType).map((wind) => ({
    id: `wind-${wind}`,
    label: `${wind} Wind`,
    category: TileCategory.WIND,
    windType: wind,
  }));

  return [...numberTiles, ...dragonTiles, ...windTiles];
}

export function createShuffledDeck(): Tile[] {
  return shuffle(createDeck());
}

export function createInitialSpecialTileValues(): SpecialTileValues {
  const values: SpecialTileValues = {};

  for (const tile of createDeck()) {
    if (tile.category !== TileCategory.NUMBER) {
      values[tile.id] = 5;
    }
  }

  return values;
}
