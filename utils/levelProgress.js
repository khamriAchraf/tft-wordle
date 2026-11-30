const progressKey = (setKey) => `tft-wordle:solved-levels:${setKey}`;

export function getSolvedLevels(setKey) {
  const raw = window.localStorage.getItem(progressKey(setKey));
  if (raw === null) return [];

  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error(`Invalid solved-level progress for set ${setKey}`);
  }

  return [...new Set(parsed.filter((level) => Number.isSafeInteger(level) && level > 0))];
}

export function markLevelSolved(setKey, levelNumber) {
  if (!Number.isSafeInteger(levelNumber) || levelNumber < 1) {
    throw new Error(`Invalid level number: ${levelNumber}`);
  }

  const solvedLevels = new Set(getSolvedLevels(setKey));
  solvedLevels.add(levelNumber);
  window.localStorage.setItem(
    progressKey(setKey),
    JSON.stringify([...solvedLevels].sort((a, b) => a - b))
  );
}
