import LevelsList from "../../../../components/LevelsList";
import compositions from "../../../../data/remix-rumble/comps";

export default function RemixRumbleLevels() {
  return (
    <LevelsList
      setKey="10"
      slug="remix-rumble"
      compositions={compositions}
    />
  );
}
