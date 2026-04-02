import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleSidebar } from "../store/uiSlice";

const navItems = [
  {
    path: "/",
    label: "Dashboard",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
    ),
  },
  {
    path: "/transactions",
    label: "Transactions",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
    ),
  },
  {
    path: "/insights",
    label: "Insights",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
    ),
  },
  {
    path: "/settings",
    label: "Settings",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
    ),
  },
];

export default function Sidebar() {
  const dispatch = useDispatch();
  const { role, theme, sidebarOpen } = useSelector((s) => s.ui);

  const isDark = theme === "dark";
  const bg = isDark ? "bg-[#16161F]" : "bg-white";
  const border = isDark ? "border-[#2A2A3D]" : "border-[#FFEDD5]";
  const textPrimary = isDark ? "text-[#FFFAF5]" : "text-[#0D0D12]";
  const textMuted = isDark ? "text-[#8885A8]" : "text-[#9A3412]";

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden md:flex flex-col fixed left-0 top-0 bottom-0 z-40 ${bg} border-r ${border} transition-all duration-300 ${
          sidebarOpen ? "w-60" : "w-[72px]"
        }`}
      >
        {/* Logo */}
        <div className={`flex items-center gap-3 px-5 h-16 border-b ${border}`}>
          <div className="w-8 h-8 rounded-lg bg-[#FB7185] flex items-center justify-center text-white font-bold text-sm shrink-0">
            Z
          </div>
          {sidebarOpen && (
            <span className={`font-semibold text-lg ${textPrimary} tracking-tight`}>
              Artha
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 flex flex-col gap-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-default ${
                  sidebarOpen ? "" : "justify-center"
                } ${
                  isActive
                    ? "bg-[#FB7185]/15 text-[#FB7185]"
                    : `${textMuted} hover:bg-[#FB7185]/8 hover:text-[#FB7185]`
                }`
              }
            >
              {item.icon}
              {sidebarOpen && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Collapse button */}
        <button
          onClick={() => dispatch(toggleSidebar())}
          className={`mx-3 mb-2 p-2 rounded-lg ${textMuted} hover:bg-[#FB7185]/10 transition-default flex items-center justify-center`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform duration-300 ${sidebarOpen ? "" : "rotate-180"}`}
          >
            <polyline points="11 17 6 12 11 7" />
            <polyline points="18 17 13 12 18 7" />
          </svg>
        </button>

        {/* Role badge */}
        <div className={`px-4 py-3 border-t ${border}`}>
          <div
            className={`flex items-center gap-2 ${
              sidebarOpen ? "" : "justify-center"
            }`}
          >
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                role === "admin"
                  ? "bg-[#FB7185]/15 text-[#FB7185]"
                  : "bg-[#F97316]/15 text-[#F97316]"
              }`}
            >
              {role === "admin" ? "⚡ Admin" : "👁 Viewer"}
            </span>
          </div>
        </div>
      </aside>

      {/* Mobile bottom navigation */}
      <nav
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around ${bg} border-t ${border} h-16 px-2`}
      >
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-medium transition-default ${
                isActive
                  ? "text-[#FB7185]"
                  : `${textMuted}`
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
