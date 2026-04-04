import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import TopNav from "./TopNav";
import BottomNav from "./BottomNav";

export default function Layout() {
  const { theme } = useSelector((s) => s.ui);
  const location = useLocation();
  const isDark = theme === "dark";

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? "bg-[#0F172A] dark" : "bg-[#FCFAF7]"} transition-colors duration-500`}>
      <TopNav />

      <main className="px-4 sm:px-6 md:px-8 lg:px-8 pt-6 pb-20 page-enter flex-1 w-full mx-auto" key={location.pathname}>
        <Outlet />
        <div className="h-20 lg:hidden w-full shrink-0"></div>
      </main>

      {/* Footer */}
      <footer className={`app-footer ${isDark ? "dark" : "light"} hidden md:block`}>
        <div className="footer-inner">
          <div className="footer-left">
            <div className="footer-logo">Z</div>
            <span className={`footer-brand ${isDark ? "text-main-dark" : "text-main-light"}`}>Artha</span>
            <span className={`footer-copy ${isDark ? "text-muted-dark" : "text-muted-light"}`}>
              © {new Date().getFullYear()} All rights reserved
            </span>
          </div>
          <div className="footer-links">
            <a href="#" className={`footer-link ${isDark ? "dark" : "light"}`}>Privacy</a>
            <a href="#" className={`footer-link ${isDark ? "dark" : "light"}`}>Terms</a>
            <a href="#" className={`footer-link ${isDark ? "dark" : "light"}`}>Support</a>
          </div>
          <div className={`footer-right ${isDark ? "text-muted-dark" : "text-muted-light"}`}>
            Made with <span className="footer-heart">❤️</span> in India
          </div>
        </div>
      </footer>

      {/* Mobile bottom nav */}
      <MobileNav isDark={isDark} />
    </div>
  );
}

/* ── Mobile Bottom Nav ── */
import { NavLink } from "react-router-dom";

const navItems = [
  { path: "/", label: "Dashboard", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
  { path: "/transactions", label: "Transactions", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> },
  { path: "/insights", label: "Insights", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg> },
  { path: "/settings", label: "Settings", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> },
];

function MobileNav({ isDark }) {
  const bg = isDark ? "bg-[#16161F]" : "bg-white";
  const border = isDark ? "border-[#2A2A3D]" : "border-[#FFEDD5]";
  const textMuted = isDark ? "text-[#8885A8]" : "text-[#9A3412]";

  return (
    <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around ${bg} border-t ${border} h-16 px-2`}>
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/"}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-medium transition-default ${
              isActive ? "text-[#FB7185]" : textMuted
            }`
          }
        >
          {item.icon}
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
