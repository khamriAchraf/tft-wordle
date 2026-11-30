import LevelsList from "../../../../components/LevelsList";
import compositions from "../../../../data/ko-coliseum/comps";

export default function KoColiseumLevels() {
  return (
    <LevelsList
      setKey="15"
      slug="ko-coliseum"
      compositions={compositions}
    />
  );
}
