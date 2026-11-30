import Head from "next/head";
import { useRouter } from "next/router";
import { BoardProvider } from "../context/BoardContext";
import { GameProvider } from "../context/GameContext";

export default function LevelPuzzlePage({
  setKey,
  compositions,
  SetComponent,
}) {
  const router = useRouter();
  const rawLevel = router.query.level;
  const levelNumber =
    typeof rawLevel === "string" && /^[1-9]\d*$/.test(rawLevel)
      ? Number(rawLevel)
      : NaN;
  const composition = compositions[levelNumber - 1];

  if (!router.isReady) return null;

  if (!Number.isSafeInteger(levelNumber) || !composition) {
    return (
      <>
        <Head>
          <title>TFTYK | Level Not Found</title>
        </Head>
        <main style={{ padding: "2rem", textAlign: "center" }}>
          <h1>Level not found</h1>
        </main>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>TFTYK | Level {levelNumber}</title>
      </Head>
      <BoardProvider setKey={setKey} mode="level">
        <GameProvider
          setKey={setKey}
          mode="level"
          levelNumber={levelNumber}
        >
          <SetComponent />
        </GameProvider>
      </BoardProvider>
    </>
  );
}
