import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Text, Title } from "@mantine/core";
import styles from "@/styles/Levels.module.css";
import remixBoardStyles from "@/styles/MyBoard.module.css";
import cyberBoardStyles from "@/styles/cybercity/MyBoard.module.css";
import koBoardStyles from "@/styles/ko-coliseum/MyBoard.module.css";
import loreBoardStyles from "@/styles/lore-and-legends/MyBoard.module.css";
import prismaticBoardStyles from "@/styles/prismatic-tour/MyBoard.module.css";
import Set14Background from "./Set14Background";
import Set15Background from "./Set15Background";
import Set16Background from "./Set16Background";
import Set19Background from "./Set19Background";
import { getSolvedLevels } from "../utils/levelProgress";

const setThemes = {
  10: remixBoardStyles,
  14: cyberBoardStyles,
  15: koBoardStyles,
  16: loreBoardStyles,
  19: prismaticBoardStyles,
};

const setBackgrounds = {
  14: Set14Background,
  15: Set15Background,
  16: Set16Background,
  19: Set19Background,
};

export default function LevelsList({ setKey, slug, compositions }) {
  const boardStyles = setThemes[setKey] || setThemes[10];
  const PageBackground = setBackgrounds[setKey];
  const [solvedLevels, setSolvedLevels] = useState([]);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [progressError, setProgressError] = useState(false);

  useEffect(() => {
    try {
      setSolvedLevels(getSolvedLevels(setKey));
    } catch (error) {
      console.error("Unable to load solved level progress.", error);
      setProgressError(true);
    } finally {
      setProgressLoaded(true);
    }
  }, [setKey]);

  return (
    <>
      <Head>
        <title>TFTYK | All Levels</title>
      </Head>
      <main className={styles.main}>
        {PageBackground && <PageBackground />}
        <Title order={1} ta="center" mb="xl">
          All Levels
        </Title>
        {!progressLoaded ? (
          <Text ta="center" role="status">
            Loading progress...
          </Text>
        ) : (
          <>
            {progressError && (
              <Text ta="center" role="alert">
                Local progress is unavailable.
              </Text>
            )}
            <div className={boardStyles.grid}>
              {compositions.map((_, index) => {
                const levelNumber = index + 1;
                const isSolved =
                  !progressError && solvedLevels.includes(levelNumber);

                return (
                  <div className={boardStyles.slot} key={levelNumber}>
                    <Link
                      className={boardStyles.placeholder}
                      href={`/${slug}/levels/${levelNumber}`}
                      aria-label={`Level ${levelNumber}${
                        isSolved ? ", solved" : ""
                      }`}
                      style={isSolved ? { opacity: 0.45 } : undefined}
                    >
                      {isSolved ? (
                        <span
                          aria-hidden="true"
                          style={{ fontSize: "1rem" }}
                        >
                          ✓
                        </span>
                      ) : (
                        <span>{levelNumber}</span>
                      )}
                    </Link>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>
    </>
  );
}
