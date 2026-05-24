export type LeaderboardEntry = {
  name: string;
  score: number;
  playedAt: number;
};

export type RankedLeaderboardEntry = {
  rank: number;
  name: string;
  score: number;
};

const STORAGE_KEY = "mahjong-hand-betting-leaderboard";
const MAX_ENTRIES = 50;

export function loadLeaderboard(): LeaderboardEntry[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LeaderboardEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveScore(score: number, name = "Player"): void {
  if (typeof window === "undefined") return;

  const entries = loadLeaderboard();
  entries.push({ name, score, playedAt: Date.now() });
  entries.sort((a, b) => b.score - a.score);
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(entries.slice(0, MAX_ENTRIES)),
  );
}

export function toRankedList(
  entries: LeaderboardEntry[],
  limit = 5,
): RankedLeaderboardEntry[] {
  return [...entries]
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry, index) => ({
      rank: index + 1,
      name: entry.name,
      score: entry.score,
    }));
}
