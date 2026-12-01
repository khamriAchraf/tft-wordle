import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { IoMdArrowDropleft } from "react-icons/io";
import { Tooltip } from "@mantine/core";
import styles from "@/styles/ModeSelection.module.css";
import set10BoardStyles from "@/styles/MyBoard.module.css";
import set10PoolStyles from "@/styles/UnitPool.module.css";
import set14BoardStyles from "@/styles/cybercity/MyBoard.module.css";
import set14PoolStyles from "@/styles/cybercity/UnitPool.module.css";
import set15BoardStyles from "@/styles/ko-coliseum/MyBoard.module.css";
import set15PoolStyles from "@/styles/ko-coliseum/UnitPool.module.css";
import set16BoardStyles from "@/styles/lore-and-legends/MyBoard.module.css";
import set16PoolStyles from "@/styles/lore-and-legends/UnitPool.module.css";
import set19BoardStyles from "@/styles/prismatic-tour/MyBoard.module.css";
import set19PoolStyles from "@/styles/prismatic-tour/UnitPool.module.css";
import MusicToggle from "../../../components/MusicToggle";
import Set14Background from "../../../components/Set14Background";
import Set15Background from "../../../components/Set15Background";
import Set16Background from "../../../components/Set16Background";
import Set19Background from "../../../components/Set19Background";

const sets = {
  cybercity: { key: "14", name: "Cyber City" },
  "ko-coliseum": { key: "15", name: "K.O. Coliseum" },
  "lore-and-legends": { key: "16", name: "Lore & Legends" },
  "prismatic-tour": { key: "19", name: "Prismatic Tour" },
  "remix-rumble": { key: "10", name: "Remix Rumble" },
};

const setBackgrounds = {
  "14": Set14Background,
  "15": Set15Background,
  "16": Set16Background,
  "19": Set19Background,
};

const setControlStyles = {
  "10": { board: set10BoardStyles, pool: set10PoolStyles },
  "14": { board: set14BoardStyles, pool: set14PoolStyles },
  "15": { board: set15BoardStyles, pool: set15PoolStyles },
  "16": { board: set16BoardStyles, pool: set16PoolStyles },
  "19": { board: set19BoardStyles, pool: set19PoolStyles },
};

const modes = [
  {
    name: "Daily",
    icon: "daily.webp",
    description: "A fresh puzzle to solve every day. A fresh puzzle to solve every day. A fresh puzzle to solve every day. A fresh puzzle to solve every day.",
    getHref: (setSlug) => `/${setSlug}`,
  },
  {
    name: "All Levels",
    icon: "all.webp",
    description: "Explore every level at your own pace.",
    getHref: (setSlug) => `/${setSlug}/levels`,
  },
  {
    name: "Reroll",
    icon: "reroll.webp",
    description: "A new game mode is coming soon.",
    getHref: (setSlug) => `/${setSlug}/reroll`,
  },
];

export default function ModeSelection({ setSlug }) {
  const set = sets[setSlug];
  const PageBackground = setBackgrounds[set.key];
  const controlStyles = setControlStyles[set.key];

  return (
    <>
      <Head>
        <title>TFTYK | Choose a Mode</title>
        <meta
          name="description"
          content={`Choose a game mode for ${set.name}.`}
        />
      </Head>
      <main className={styles.page}>
        {PageBackground && (
          <div className={styles.backgroundLayer} aria-hidden="true">
            <PageBackground />
          </div>
        )}
        <Tooltip label="Return to Set Selection">
          <Link href="/">
            <button
              type="button"
              className={`${controlStyles.pool.return} ${styles.previousButton}`}
              aria-label="Back to set selection"
              title="Back to set selection"
            >
              <IoMdArrowDropleft className={controlStyles.pool.returnIcon} />
            </button>
          </Link>
        </Tooltip>
        <MusicToggle
          buttonClassName={`${controlStyles.board.clear} ${styles.muteButton}`}
          iconClassName={controlStyles.board.clearIcon}
        />
        <h1 className={styles.heading}>Choose One</h1>
        <nav className={styles.modeCards} aria-label="Choose a game mode">
          {modes.map((mode) => (
            <Link
              key={mode.name}
              href={mode.getHref(setSlug)}
              className={styles.card}
              aria-label={`${mode.name}: ${mode.description}`}
            >
              <span
                className={`${styles.artwork} ${styles[`set${set.key}Card`]}`}
              >
                <Image
                  src={`/images/set${set.key}-card.svg`}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 700px) 85vw, 45vw"
                  className={styles.cardBackground}
                />
                <Image
                  src={`/images/set${set.key}-card-hover.svg`}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 700px) 85vw, 45vw"
                  className={styles.cardHoverBackground}
                />
                <Image
                  src={`/images/${mode.icon}`}
                  alt=""
                  width={160}
                  height={160}
                  className={styles.modeIcon}
                />
                <span className={styles.modeName}>{mode.name}</span>
                <span className={styles.description}>{mode.description}</span>
              </span>
            </Link>
          ))}
        </nav>
      </main>
    </>
  );
}

export function getStaticPaths() {
  return {
    paths: Object.keys(sets).map((setSlug) => ({ params: { set: setSlug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { setSlug: params.set } };
}
