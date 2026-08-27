import { NavLink, Outlet } from "react-router-dom";
import { Logo } from "./ui";
import { useAuth } from "../auth";

const links = [
  ["Home Dashboard", "/app/home", "🏠"],
  ["Search Specialists", "/app/search", "🔎"],
  ["AI Health Assistant", "/app/chat", "🤖"],
  ["Specialist Categories", "/app/specialists", "🩺"],
  ["Recently Visited", "/app/recent", "🕘"],
  ["Health Tips", "/app/tips", "💡"],
];

export default function AppShell() {
  const { user } = useAuth();
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo />
        <p style={{ color: "#93c5fd", fontSize: 12, fontWeight: 800, margin: "18px 8px 10px" }}>PHASE 2 · DASHBOARD</p>
        <nav>
          {links.map(([label, to, icon]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              <span>{icon}</span> {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <strong>Smarter Care. Healthier You.</strong>
          <p className="hint" style={{ color: "#cbd5e1", margin: "8px 0 0" }}>
            {user?.name || "Guest"} · signed in
          </p>
        </div>
      </aside>
      <div>
        <Outlet />
      </div>
      <nav className="mobile-nav">
        <NavLink to="/app/home" className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
        <NavLink to="/app/chat" className={({ isActive }) => (isActive ? "active" : "")}>Chat</NavLink>
        <NavLink to="/app/health" className={({ isActive }) => (isActive ? "active" : "")}>My Health</NavLink>
        <NavLink to="/app/recent" className={({ isActive }) => (isActive ? "active" : "")}>History</NavLink>
        <NavLink to="/app/profile" className={({ isActive }) => (isActive ? "active" : "")}>Profile</NavLink>
      </nav>
    </div>
  );
}
