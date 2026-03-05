import { useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const displayName =
    location.pathname === "/" ? "MissionControl" : "Observatory";
  return (
    <div className="flex justify-between m-3 px-5 font-bold text-2xl tracking-wide">
      {displayName}
    </div>
  );
};

export default Header;
