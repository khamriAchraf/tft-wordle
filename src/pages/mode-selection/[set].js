import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/ModeSelection.module.css";

const sets = {
  cybercity: { key: "14", name: "Cyber City" },
  "ko-coliseum": { key: "15", name: "K.O. Coliseum" },
  "lore-and-legends": { key: "16", name: "Lore & Legends" },
  "prismatic-tour": { key: "19", name: "Prismatic Tour" },
  "remix-rumble": { key: "10", name: "Remix Rumble" },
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

  return (
    <>
      <Head>
        <title>TFTYK | Choose a Mode</title>
        <meta
          name="description"
          content={`Choose a game mode for ${set.name}.`}
        />
      </Head>
      <main
        className={styles.page}
        style={{
          "--selection-background": `url("/images/set-${set.key}-selection-bg.png")`,
        }}
      >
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
                  src={`/images/set-${set.key}-card.png`}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 700px) 85vw, 45vw"
                  className={styles.cardBackground}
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
