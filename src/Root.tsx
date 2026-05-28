import { Composition } from "remotion";
import { BusyProfessionalAd } from "./BusyProfessionalAd";
import "./global.css";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BusyProfessionalAd"
        component={BusyProfessionalAd}
        durationInFrames={450} // 15 seconds
        fps={30}
        width={1080}
        height={1920} // Vertical format
      />
    </>
  );
};
