import LevelsList from "../../../../components/LevelsList";
import compositions from "../../../../data/cybercity/comps";

export default function CybercityLevels() {
  return (
    <LevelsList
      setKey="14"
      slug="cybercity"
      compositions={compositions}
    />
  );
}
