import LevelPuzzlePage from "../../../../components/LevelPuzzlePage";
import Set15 from "../../../../components/Set15";
import compositions from "../../../../data/ko-coliseum/comps";

export default function KoColiseumLevel() {
  return (
    <LevelPuzzlePage
      setKey="15"
      compositions={compositions}
      SetComponent={Set15}
    />
  );
}
