import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const OwnerLayout = () => (
  <div className="flex h-screen bg-slate-100">
    <Sidebar />
    <div className="flex-1 flex flex-col overflow-hidden">
      <main className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  </div>
);

export default OwnerLayout;
