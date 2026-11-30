import {Composition} from "remotion";
import {MuseumIntro} from "./MuseumIntro";
import {DURATION, HEIGHT, WIDTH} from "./theme";

export const RemotionRoot = () => {
  return (
    <Composition
      id="MuseumIntro"
      component={MuseumIntro}
      durationInFrames={DURATION}
      fps={30}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
