import AutoReveal from "./AutoReveal";
import ClickPulse from "./ClickPulse";
import CursorAura from "./CursorAura";
import InteractiveDepth from "./InteractiveDepth";
import RouteCurtain from "./RouteCurtain";
import ScrollProgress from "./ScrollProgress";

/** Site-wide motion layers mounted once inside the router. */
const GlobalMotion = () => {
  return (
    <>
      <ScrollProgress />
      <CursorAura />
      <ClickPulse />
      <RouteCurtain />
      <AutoReveal />
      <InteractiveDepth />
    </>
  );
};

export default GlobalMotion;
