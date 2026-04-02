import { useSelector, useDispatch } from "react-redux";
import { setRole, toggleTheme, toggleSidebar } from "../store/uiSlice";
import { useState, useRef, useEffect } from "react";

export default function TopBar({ title }) {
  const dispatch = useDispatch();
  const { role, theme } = useSelector((s) => s.ui);
  const isDark = theme === "dark";
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header
      className={`h-16 flex items-center justify-between px-5 border-b ${
        isDark ? "border-[#2A2A3D] bg-[#16161F]" : "border-[#FFEDD5] bg-white"
      }`}
    >
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="md:hidden p-2 rounded-lg text-[#8885A8] hover:bg-[#FB7185]/10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <h1
          className={`text-lg font-semibold tracking-tight ${
            isDark ? "text-[#FFFAF5]" : "text-[#0D0D12]"
          }`}
        >
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Role Switcher */}
        <div className="relative" ref={dropRef}>
          <button
            id="role-switcher"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium border transition-default ${
              isDark
                ? "border-[#2A2A3D] text-[#FFFAF5] hover:border-[#FB7185]/40"
                : "border-[#FFEDD5] text-[#0D0D12] hover:border-[#FB7185]/40"
            }`}
          >
            <span>{role === "admin" ? "⚡ Admin" : "👁 Viewer"}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          {dropdownOpen && (
            <div
              className={`absolute right-0 top-full mt-1 w-36 rounded-xl border py-1 z-50 ${
                isDark
                  ? "bg-[#1E1E2E] border-[#2A2A3D]"
                  : "bg-white border-[#FFEDD5]"
              }`}
            >
              {["admin", "viewer"].map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    dispatch(setRole(r));
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm transition-default ${
                    role === r
                      ? "text-[#FB7185] bg-[#FB7185]/10"
                      : isDark
                      ? "text-[#FFFAF5] hover:bg-[#FB7185]/8"
                      : "text-[#0D0D12] hover:bg-[#FB7185]/8"
                  }`}
                >
                  {r === "admin" ? "⚡ Admin" : "👁 Viewer"}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          id="theme-toggle"
          onClick={() => dispatch(toggleTheme())}
          className={`p-2 rounded-xl border transition-default ${
            isDark
              ? "border-[#2A2A3D] text-[#8885A8] hover:text-[#FFFAF5] hover:border-[#FB7185]/40"
              : "border-[#FFEDD5] text-[#9A3412] hover:text-[#0D0D12] hover:border-[#FB7185]/40"
          }`}
        >
          {isDark ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          )}
        </button>
      </div>
    </header>
  );
}
