import LevelsList from "../../../../components/LevelsList";
import compositions from "../../../../data/prismatic-tour/comps";

export default function PrismaticTourLevels() {
  return (
    <LevelsList
      setKey="19"
      slug="prismatic-tour"
      compositions={compositions}
    />
  );
}
