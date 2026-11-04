import { useLocation } from "react-router-dom";
import AutoReveal from "./AutoReveal";
import ClickPulse from "./ClickPulse";
import CursorAura from "./CursorAura";
import RouteCurtain from "./RouteCurtain";
import ScrollProgress from "./ScrollProgress";

/** Site-wide motion layers mounted once inside the router. */
const GlobalMotion = () => {
  const { pathname } = useLocation();
  return (
    <>
      {/* Portfolio has its own progress bar */}
      {pathname !== "/portfolio" && <ScrollProgress />}
      <CursorAura />
      <ClickPulse />
      <RouteCurtain />
      <AutoReveal />
    </>
  );
};

export default GlobalMotion;
