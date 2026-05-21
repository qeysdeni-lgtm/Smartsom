import { useState } from "react";
import { Sparkles, Menu, X, User, ShieldAlert, Award } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenMohamed: () => void;
  unlockedCertifications: number;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  onOpenMohamed,
  unlockedCertifications,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", labelSo: "Hoyga" },
    { id: "tools", label: "AI Tools", labelSo: "Tools-ka AI" },
    { id: "academy", label: "AI Academy", labelSo: "Akadeemiyada" },
    { id: "animations", label: "Animation Studio", labelSo: "Animation-ka" },
    { id: "generator", label: "Video Studio", labelSo: "Muuqaal Abuuraha" },
    { id: "marketplace", label: "Freelance Hub", labelSo: "Suuqa Farsamada" },
    { id: "forum", label: "Community", labelSo: "Bulshada" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0b0b0b]/80 backdrop-blur-md border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setCurrentTab("home")}
            id="navbar-brand-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-950/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-display font-bold text-white tracking-wider">
                SMAR<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">SOM</span>
              </span>
              <span className="block text-[8px] tracking-tight text-gray-500 font-mono">
                GLOBAL SYSTEM
              </span>
            </div>
          </div>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all ${
                  currentTab === item.id
                    ? "bg-gradient-to-r from-blue-950/40 to-purple-950/40 text-blue-300 border border-blue-900/40"
                    : "text-gray-400 hover:text-white hover:bg-[#151515]"
                }`}
              >
                <span>{item.label}</span>
                <span className="block text-[8px] text-gray-500 font-normal">{item.labelSo}</span>
              </button>
            ))}
          </nav>

          {/* Action buttons on the right side */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Certifications indicator */}
            {unlockedCertifications > 0 && (
              <div className="flex items-center gap-1.5 bg-[#121c15] border border-emerald-900/30 text-emerald-400 px-3 py-1.5 rounded-xl text-xs font-mono">
                <Award className="w-3.5 h-3.5" />
                <span>{unlockedCertifications} Certified</span>
              </div>
            )}

            {/* Glowing Eng. Mohamed support button */}
            <button
              onClick={onOpenMohamed}
              className="relative inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-950/50 to-purple-950/50 text-xs text-blue-300 font-semibold px-3.5 py-2.5 rounded-xl border border-blue-800/40 hover:border-blue-700/60 transition-all cursor-pointer shadow-lg shadow-purple-950/20"
              id="navbar-mohamed-spotlight-btn"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Eng. Mohamed (Direct Support)</span>
            </button>

            <button 
              onClick={() => setCurrentTab("dashboard")}
              className="p-2.5 rounded-xl bg-[#141414] border border-gray-900 text-gray-400 hover:text-white transition-all cursor-pointer"
              title="Dashboard"
            >
              <User className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile hamburger icon */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenMohamed}
              className="bg-blue-950/40 border border-blue-900/40 text-blue-400 p-2 rounded-xl text-xs"
              title="Mentor"
            >
              Mentor
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-400 hover:text-white focus:outline-none"
              id="mobile-navbar-burger"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F0F0F] border-b border-gray-900 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="space-y-1.5 px-3 py-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  currentTab === item.id
                    ? "bg-blue-950/30 text-blue-300 border-l-2 border-blue-500"
                    : "text-gray-400 hover:text-white hover:bg-[#181818]"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>{item.label}</span>
                  <span className="text-[10px] text-gray-500 font-mono">{item.labelSo}</span>
                </div>
              </button>
            ))}

            <div className="pt-3 border-t border-gray-900 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenMohamed();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Eng. Mohamed (+252710618182)
              </button>
              
              <button
                onClick={() => {
                  setCurrentTab("dashboard");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center bg-[#151515] text-gray-300 px-4 py-2.5 rounded-xl text-xs border border-gray-900 cursor-pointer"
              >
                My User Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
