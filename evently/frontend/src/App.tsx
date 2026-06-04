import { Link, NavLink, Route, Routes } from "react-router-dom";
import { CalendarHeart, Menu, Search, Sparkles, UserRound } from "lucide-react";
import LandingPage from "./pages/LandingPage";
import MarketplacePage from "./pages/MarketplacePage";
import PlannerPage from "./pages/PlannerPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import ProviderPage from "./pages/ProviderPage";

const navItems = [
  { to: "/marketplace", label: "Marketplace" },
  { to: "/planner", label: "AI Planner" },
  { to: "/dashboard", label: "Dashboard" },
];

function App() {
  return (
    <div className="min-h-screen bg-[#f8fffd] text-ink">
      <header className="sticky top-0 z-50 border-b border-white/40 bg-white/75 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-lg font-black tracking-wide text-ocean">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-aqua via-lagoon to-emerald text-white shadow-glow">
              <CalendarHeart size={22} />
            </span>
            EVENTLY
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/marketplace" className="icon-button" aria-label="Search providers">
              <Search size={18} />
            </Link>
            <Link to="/planner" className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 sm:flex">
              <Sparkles size={16} />
              Plan
            </Link>
            <Link to="/login" className="icon-button" aria-label="Account">
              <UserRound size={18} />
            </Link>
            <button className="icon-button md:hidden" aria-label="Open menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/forgot-password" element={<AuthPage mode="forgot" />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/providers/:providerId" element={<ProviderPage />} />
      </Routes>
    </div>
  );
}

export default App;
