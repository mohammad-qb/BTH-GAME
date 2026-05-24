export enum TileCategory {
  NUMBER = "NUMBER",
  DRAGON = "DRAGON",
  WIND = "WIND",
}

export enum DragonType {
  RED = "RED",
  GREEN = "GREEN",
  WHITE = "WHITE",
}

export enum WindType {
  EAST = "EAST",
  WEST = "WEST",
  NORTH = "NORTH",
  SOUTH = "SOUTH",
}

export type BaseTile = {
  id: string;
  label: string;
  category: TileCategory;
};

export type NumberTile = BaseTile & {
  category: TileCategory.NUMBER;
  value: number;
};

export type DragonTile = BaseTile & {
  category: TileCategory.DRAGON;
  dragonType: DragonType;
};

export type WindTile = BaseTile & {
  category: TileCategory.WIND;
  windType: WindType;
};

export type Tile = NumberTile | DragonTile | WindTile;
