import { Composition } from "remotion";
import { ExecutiveDemoVideo } from "./ExecutiveDemoVideo";

export const RemotionRoot = () => {
  return (
    <Composition
      id="ExecutiveDemo"
      component={ExecutiveDemoVideo}
      durationInFrames={1620}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
