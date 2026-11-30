import LevelPuzzlePage from "../../../../components/LevelPuzzlePage";
import Set19 from "../../../../components/Set19";
import compositions from "../../../../data/prismatic-tour/comps";

export default function PrismaticTourLevel() {
  return (
    <LevelPuzzlePage
      setKey="19"
      compositions={compositions}
      SetComponent={Set19}
    />
  );
}
