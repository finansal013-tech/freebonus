import { LayoutGrid, BookOpen, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAdminAuth } from "../hooks/useAdminAuth";

export const ModernHeader = () => {
  const [settings, setSettings] = useState<any>({});
  const { isAuthenticated } = useAdminAuth();

  useEffect(() => {
    fetch("http://localhost:3001/api/settings")
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error("Settings fetch error:", err));
  }, []);

  const headerLogo = settings.headerLogoUrl || settings.logoUrl;
  const brandTitle = settings.siteTitle || "NEXUS";

  return (
    <header className="w-full py-4 px-6 flex items-center justify-between sticky top-0 z-50 border-b border-white/[0.05] bg-casino-bg/80 backdrop-blur-md">
      <div className="flex items-center gap-12">
        <Link to="/" className="flex items-center gap-2 group">
          {headerLogo ? (
            <div className="h-9 flex items-center">
              <img
                src={`http://localhost:3001${headerLogo}`}
                alt={brandTitle}
                className="h-9 w-auto object-contain"
              />
            </div>
          ) : (
            <>
              <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-600/20 overflow-hidden">
                <span className="text-white font-bold text-sm">
                  {brandTitle?.charAt(0) || "N"}
                </span>
              </div>
              <span className="text-xl font-semibold text-white tracking-tight header-text">
                {brandTitle}
              </span>
            </>
          )}
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-white transition-colors tracking-[0.2em]">
            <Home size={14} className="text-indigo-500/50" />
            Ana Sayfa
          </Link>
          <Link to="/blog" className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-white transition-colors tracking-[0.2em]">
            <BookOpen size={14} className="text-indigo-500/50" />
            Blog
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {isAuthenticated && (
          <Link to="/admin" className="p-2 text-slate-500 hover:text-indigo-400 transition-colors">
            <LayoutGrid size={20} />
          </Link>
        )}
      </div>
    </header>
  );
};
