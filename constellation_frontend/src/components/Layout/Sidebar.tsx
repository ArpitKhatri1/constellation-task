import { House, Telescope } from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
const Sidebar = () => {
  return (
    <div className="ml-4  pb-10 flex flex-col ">
      <div className=" flex flex-col gap-5 ">
        <Link to="/">
          <div>
            <SidebarItem Icon={House} />
          </div>
        </Link>
        <Link to="/observatory">
          <div>
            <SidebarItem Icon={Telescope} />
          </div>
        </Link>
      </div>
    </div>
  );
};

type SidebarProps = {
  Icon: LucideIcon;
};

const SidebarItem = ({ Icon }: SidebarProps) => {
  return (
    <div className=" h-10 w-10 rounded-l-lg bg-red-100 flex items-center justify-center ">
      <Icon size={22} />
    </div>
  );
};

export default Sidebar;
