import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  LogOut,
  X,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

const navigationItems = [
  {
    label: "Overview",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Crowd Entries",
    path: "/crowd-entries",
    icon: Users,
  },
];

export default function Sidebar({ isOpen = false, onClose }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    onClose?.();
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className={`dashboard-sidebar${isOpen ? " sidebar-open" : ""}`}
      aria-label="Main navigation"
    >
      <div className="sidebar-brand">
        <div className="brand-mark">K</div>

        <div>
          <div className="brand-name">kloudspot</div>
          <div className="brand-caption">
            CROWD INTELLIGENCE
          </div>
        </div>

        <button
          type="button"
          className="sidebar-close-button"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <X size={21} />
        </button>
      </div>

      <div className="sidebar-section-label">
        WORKSPACE
      </div>

      <nav className="sidebar-navigation">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
            title={label}
          >
            <Icon size={19} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div
          className="sidebar-status"
          role="status"
          aria-label="Analytics connection status is not yet available"
        >
          <span className="status-indicator" />
          <span>Analytics workspace</span>
        </div>

        <button
          type="button"
          className="sidebar-link logout-link"
          onClick={handleLogout}
        >
          <LogOut size={19} aria-hidden="true" />
          <span>Logout</span>
        </button>

        <div className="sidebar-footer">
          <span>Kloudspot Crowd Solutions</span>
          <span>Dashboard v1.0</span>
        </div>
      </div>
    </aside>
  );
}