import LevelPuzzlePage from "../../../../components/LevelPuzzlePage";
import Set10 from "../../../../components/Set10";
import compositions from "../../../../data/remix-rumble/comps";

export default function RemixRumbleLevel() {
  return (
    <LevelPuzzlePage
      setKey="10"
      compositions={compositions}
      SetComponent={Set10}
    />
  );
}
