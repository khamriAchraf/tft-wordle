import React from "react";
import styles from "@/styles/Home.module.css";
import { Text } from "@mantine/core";
import HomeLeft from "../../components/HomeLeft";
import HomeCenter from "../../components/HomeCenter";
import HomeRight from "../../components/HomeRight";
import HomeSection4 from "../../components/HomeSection4";
import HomeSection19 from "../../components/HomeSection19";
import MusicToggle from "../../components/MusicToggle";
import { useMusic } from "../../context/MusicContext";
import { useRouter } from "next/router";

const Home = () => {
  const router = useRouter();
  const { selectSet } = useMusic();

  const handleSetClick = (setSlug, setKey) => {
    selectSet(setKey);
    router.push(`/mode-selection/${setSlug}`);
  };

  return (
    <div className={styles.home}>
      <MusicToggle
        buttonClassName={styles.musicToggle}
        iconClassName={styles.musicToggleIcon}
        prompt="Unmute for music"
      />
      <div className={styles.container}>
        <Text size="xl" align="center">
          Welcome to TFTYK, Pick a set to start
        </Text>
      </div>
      <div className={styles.sectionLarge}>
        <HomeSection19 onClick={() => handleSetClick('prismatic-tour', '19')} />
      </div>
      <div className={styles.section}>
        <HomeSection4 onClick={() => handleSetClick('lore-and-legends', '16')} />
      </div>
      <div className={styles.section}>
        <HomeLeft onClick={() => handleSetClick('ko-coliseum', '15')} />

      </div>
      <div className={styles.section}>
        <HomeCenter onClick={() => handleSetClick('cybercity', '14')} />

      </div>
      <div className={styles.section}>
        <HomeRight onClick={() => handleSetClick('remix-rumble', '10')} />

      </div>
      <div className={styles.disclaimer}>
        <Text color="#888" size="sm">
          This website is a fan-made project and is not affiliated with,
          endorsed by, or sponsored by Riot Games or Teamfight Tactics. All
          trademarks are property of their respective owners. No copyright
          infringement is intended.
        </Text>
      </div>
    </div>
  );
};

export default Home;
