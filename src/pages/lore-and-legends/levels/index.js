import LevelsList from "../../../../components/LevelsList";
import compositions from "../../../../data/lore-and-legends/comps";

export default function LoreAndLegendsLevels() {
  return (
    <LevelsList
      setKey="16"
      slug="lore-and-legends"
      compositions={compositions}
    />
  );
}