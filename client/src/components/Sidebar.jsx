import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, Store, LogOut, Star, KeyRound, ChevronDown
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import { ROUTES, ROLE_LABELS } from "../utils/constants";

const adminLinks = [
  { to: ROUTES.ADMIN.DASHBOARD, label: "Dashboard", icon: LayoutDashboard },
  { to: ROUTES.ADMIN.USERS, label: "Users", icon: Users },
  { to: ROUTES.ADMIN.STORES, label: "Stores", icon: Store },
];

const userLinks = [
  { to: ROUTES.USER.STORES, label: "Stores", icon: Store },
  { to: ROUTES.USER.PASSWORD, label: "Change Password", icon: KeyRound },
];

const ownerLinks = [
  { to: ROUTES.OWNER.DASHBOARD, label: "Dashboard", icon: LayoutDashboard },
  { to: ROUTES.OWNER.PASSWORD, label: "Change Password", icon: KeyRound },
];

const Sidebar = () => {
  const { user, logout, isAdmin, isUser, isOwner } = useAuth();
  const navigate = useNavigate();

  const links = isAdmin ? adminLinks : isUser ? userLinks : ownerLinks;

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <aside className="w-56 shrink-0 flex flex-col bg-white border-r border-slate-200 h-screen sticky top-0">
      {/* Brand */}
      <div className="flex items-center gap-2 px-5 py-5 border-b border-slate-200">
        <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center">
          <Star size={14} fill="white" className="text-white" />
        </div>
        <span className="font-bold text-slate-900 text-base">StoreRate</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="px-3 py-4 border-t border-slate-200">
        <div className="px-3 mb-3">
          <p className="text-xs font-semibold text-slate-900 truncate">{user?.name}</p>
          <p className="text-xs text-slate-500">{ROLE_LABELS[user?.role]}</p>
        </div>
        <button
          onClick={handleLogout}
          className="sidebar-link w-full text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
