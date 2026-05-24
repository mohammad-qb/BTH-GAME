"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Tile } from "../types/tile.type";
import { formatTileLabel, getTileCategoryStyle } from "../utils/tile";
import {
  getTileAssetPath,
  getTileGlyphStyle,
} from "../utils/tile-icons";

type MahjongTileProps = {
  tile: Tile;
  index?: number;
  reveal?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeClasses = {
  sm: { box: "h-[3.25rem] w-[2.25rem]", glyph: "text-xl", img: 28 },
  md: { box: "h-[4rem] w-[2.75rem]", glyph: "text-2xl", img: 34 },
  lg: { box: "h-[5rem] w-[3.25rem]", glyph: "text-3xl", img: 42 },
};

export function MahjongTile({
  tile,
  index = 0,
  reveal = true,
  size = "md",
}: MahjongTileProps) {
  const categoryStyle = getTileCategoryStyle(tile);
  const glyphStyle = getTileGlyphStyle(tile);
  const assetPath = getTileAssetPath(tile);
  const [assetFailed, setAssetFailed] = useState(false);
  const useAsset = assetPath && !assetFailed;
  const dims = sizeClasses[size];
  const ariaLabel = formatTileLabel(tile);

  return (
    <motion.div
      role="img"
      aria-label={ariaLabel}
      initial={reveal ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group relative flex shrink-0 flex-col items-center justify-center overflow-hidden rounded-lg border border-t-[3px] shadow-[0_4px_12px_rgba(0,0,0,0.35)] ring-1 ${categoryStyle.accentBorder} ${glyphStyle.accentRing} ${glyphStyle.tileBg} ${dims.box}`}
    >
      {useAsset ? (
        <Image
          src={assetPath}
          alt=""
          width={dims.img}
          height={Math.round(dims.img * 1.35)}
          className="object-contain"
          onError={() => setAssetFailed(true)}
          unoptimized
        />
      ) : (
        <span
          className={`select-none leading-none ${glyphStyle.glyphClass} ${dims.glyph}`}
          style={{ fontFamily: "var(--font-tile-glyph), 'Noto Serif SC', serif" }}
        >
          {glyphStyle.glyph}
        </span>
      )}
    </motion.div>
  );
}
