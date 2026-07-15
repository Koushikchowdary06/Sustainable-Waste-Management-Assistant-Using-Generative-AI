import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const LINKS = [
  { to: "/", label: "Scan", icon: "🔍" },
  { to: "/map", label: "Map", icon: "📍" },
  { to: "/history", label: "History", icon: "🕓" },
  { to: "/dashboard", label: "Dashboard", icon: "📊" },
];

export default function Navbar() {
  const { isDemoMode, logOut, isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!isAuthenticated) return null;

  const linkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-mono transition-colors ${
      isActive
        ? "bg-accent/15 text-accent border border-accent/40"
        : "text-muted hover:text-white hover:bg-surface2 border border-transparent"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl">🌱</span>
          <span className="font-condensed font-bold text-lg tracking-wide">
            WasteGuide <span className="text-accent">AI</span>
          </span>
          {isDemoMode && (
            <span className="ml-2 px-2 py-0.5 rounded-full bg-warn/20 text-warn text-[10px] font-mono uppercase border border-warn/40">
              Demo Mode
            </span>
          )}
        </div>

        <nav className="hidden md:flex items-center gap-2">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass}>
              <span>{l.icon}</span> {l.label}
            </NavLink>
          ))}
          <button
            onClick={logOut}
            className="ml-2 px-3 py-2 rounded-lg text-sm font-mono text-muted hover:text-danger border border-transparent hover:border-danger/40"
          >
            Logout
          </button>
        </nav>

        <button
          className="md:hidden text-2xl text-muted"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-1 px-4 pb-4 border-t border-border">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={linkClass}
              onClick={() => setMenuOpen(false)}
            >
              <span>{l.icon}</span> {l.label}
            </NavLink>
          ))}
          <button
            onClick={logOut}
            className="text-left px-3 py-2 rounded-lg text-sm font-mono text-danger"
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
}
