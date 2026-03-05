import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

const SidebarLayout = () => {
  return (
    <div className="min-h-screen w-screen max-w-full overflow-x-hidden flex flex-col">
      <Header />
      <div className="flex flex-1 w-full">
        <Sidebar />
        <Outlet />
      </div>
    </div>
  );
};

export default SidebarLayout;
