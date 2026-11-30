import LevelPuzzlePage from "../../../../components/LevelPuzzlePage";
import Set14 from "../../../../components/Set14";
import compositions from "../../../../data/cybercity/comps";

export default function CybercityLevel() {
  return (
    <LevelPuzzlePage
      setKey="14"
      compositions={compositions}
      SetComponent={Set14}
    />
  );
}
