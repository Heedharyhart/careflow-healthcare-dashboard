import { useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Activity,
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  Settings,
  Bell,
  Search,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import useTheme from "../hooks/useTheme";

const nav = [
  ["/", "Overview", LayoutDashboard],
  ["/patients", "Patients", Users],
  ["/appointments", "Appointments", CalendarDays],
  ["/records", "Medical records", FileText],
] as const;

type ShellProps = {
  children: ReactNode;
};

export default function Shell({ children }: ShellProps) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const { theme, toggleTheme } = useTheme();
  const title = nav.find((n) => n[0] === loc.pathname)?.[1] || "Settings";

  return (
    <div className="shell">
      <aside className={open ? "side open" : "side"}>
        <div className="brand">
          <span className="brandicon">
            <Activity />
          </span>
          careflow
          <button className="close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X />
          </button>
        </div>
        <div className="workspace">
          <b>CH</b>
          <span>
            <strong>CareFlow Health</strong>
            <small>Workspace</small>
          </span>
        </div>
        <label>WORKSPACE</label>
        {nav.map(([to, name, Icon]) => (
          <NavLink
            end={to === "/"}
            onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? "nav active" : "nav")}
            to={to}
            key={to}
          >
            <Icon size={18} />
            {name}
          </NavLink>
        ))}
        <div className="sidebottom">
          <NavLink
            onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? "nav active" : "nav")}
            to="/settings"
          >
            <Settings size={18} />
            Settings
          </NavLink>
          <div className="profile">
            <b>JD</b>
            <span>
              <strong>Jordan Davis</strong>
              <small>Administrator</small>
            </span>
          </div>
        </div>
      </aside>
      {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="Close menu" />}
      <section className="main">
        <header>
          <button className="hamb" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu />
          </button>
          <div className="crumb">
            Workspace <i>/</i> <strong>{title}</strong>
          </div>
          <div className="headright">
            <span className="searchtop">
              <Search size={16} /> Search anything...
            </span>
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Bell size={19} />
            <b className="userdot">JD</b>
          </div>
        </header>
        <main>{children}</main>
      </section>
    </div>
  );
}
