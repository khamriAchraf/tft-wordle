import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Text, Title, Tooltip } from "@mantine/core";
import { IoMdArrowDropleft, IoMdArrowDropright } from "react-icons/io";
import styles from "@/styles/Levels.module.css";
import remixBoardStyles from "@/styles/MyBoard.module.css";
import cyberBoardStyles from "@/styles/cybercity/MyBoard.module.css";
import koBoardStyles from "@/styles/ko-coliseum/MyBoard.module.css";
import loreBoardStyles from "@/styles/lore-and-legends/MyBoard.module.css";
import prismaticBoardStyles from "@/styles/prismatic-tour/MyBoard.module.css";
import remixPoolStyles from "@/styles/UnitPool.module.css";
import cyberPoolStyles from "@/styles/cybercity/UnitPool.module.css";
import koPoolStyles from "@/styles/ko-coliseum/UnitPool.module.css";
import lorePoolStyles from "@/styles/lore-and-legends/UnitPool.module.css";
import prismaticPoolStyles from "@/styles/prismatic-tour/UnitPool.module.css";
import Set14Background from "./Set14Background";
import Set15Background from "./Set15Background";
import Set16Background from "./Set16Background";
import Set19Background from "./Set19Background";
import MusicToggle from "./MusicToggle";
import { getSolvedLevels } from "../utils/levelProgress";

const setThemes = {
  10: { board: remixBoardStyles, pool: remixPoolStyles },
  14: { board: cyberBoardStyles, pool: cyberPoolStyles },
  15: { board: koBoardStyles, pool: koPoolStyles },
  16: { board: loreBoardStyles, pool: lorePoolStyles },
  19: { board: prismaticBoardStyles, pool: prismaticPoolStyles },
};

const setBackgrounds = {
  14: Set14Background,
  15: Set15Background,
  16: Set16Background,
  19: Set19Background,
};

const LEVELS_PER_PAGE = 15;

export default function LevelsList({ setKey, slug, compositions }) {
  const { board: boardStyles, pool: poolStyles } =
    setThemes[setKey] || setThemes[10];
  const PageBackground = setBackgrounds[setKey];
  const [solvedLevels, setSolvedLevels] = useState([]);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [progressError, setProgressError] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const pageCount = Math.max(1, Math.ceil(compositions.length / LEVELS_PER_PAGE));
  const firstLevelNumber = pageIndex * LEVELS_PER_PAGE + 1;
  const visibleCompositions = compositions.slice(
    pageIndex * LEVELS_PER_PAGE,
    firstLevelNumber - 1 + LEVELS_PER_PAGE
  );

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
        <Tooltip label="Return to Mode Selection">
          <Link href={`/mode-selection/${slug}`}>
            <button
              type="button"
              className={`${poolStyles.return} ${styles.previousButton}`}
              aria-label="Back to mode selection"
              title="Back to mode selection"
            >
              <IoMdArrowDropleft className={poolStyles.returnIcon} />
            </button>
          </Link>
        </Tooltip>
        <MusicToggle
          buttonClassName={`${boardStyles.clear} ${styles.muteButton}`}
          iconClassName={boardStyles.clearIcon}
        />
        <Title className={styles.heading} order={1} ta="center">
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
            <div className={styles.levelGrid}>
              {visibleCompositions.map((_, index) => {
                const levelNumber = firstLevelNumber + index;
                const isSolved =
                  !progressError && solvedLevels.includes(levelNumber);
                const levelBackground = isSolved
                  ? `/images/set${setKey}-level-completed.svg`
                  : `/images/set${setKey}-level.svg`;

                return (
                  <div className={styles.levelSlot} key={levelNumber}>
                    <Link
                      className={`${styles.levelCard}${
                        isSolved ? ` ${styles.levelCardCompleted}` : ""
                      }`}
                      href={`/${slug}/levels/${levelNumber}`}
                      aria-label={`Level ${levelNumber}${
                        isSolved ? ", solved" : ""
                      }`}
                      style={{
                        "--level-card-background": `url("${levelBackground}")`,
                        "--level-card-hover-background": `url("/images/set${setKey}-level-hover.svg")`,
                      }}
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
            <nav className={styles.carouselControls} aria-label="Level pages">
              <button
                type="button"
                className={boardStyles.clear}
                aria-label="Previous level page"
                onClick={() => setPageIndex((current) => Math.max(0, current - 1))}
                disabled={pageIndex === 0}
              >
                <IoMdArrowDropleft className={boardStyles.clearIcon} />
              </button>
              <Text className={styles.pageIndicator} aria-live="polite">
                {pageIndex + 1} / {pageCount}
              </Text>
              <button
                type="button"
                className={boardStyles.clear}
                aria-label="Next level page"
                onClick={() =>
                  setPageIndex((current) => Math.min(pageCount - 1, current + 1))
                }
                disabled={pageIndex >= pageCount - 1}
              >
                <IoMdArrowDropright className={boardStyles.clearIcon} />
              </button>
            </nav>
          </>
        )}
      </main>
    </>
  );
}
