import LevelPuzzlePage from "../../../../components/LevelPuzzlePage";
import Set16 from "../../../../components/Set16";
import compositions from "../../../../data/lore-and-legends/comps";

export default function LoreAndLegendsLevel() {
  return (
    <LevelPuzzlePage
      setKey="16"
      compositions={compositions}
      SetComponent={Set16}
    />
  );
}
