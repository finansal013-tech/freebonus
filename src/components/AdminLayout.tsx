import { ReactNode } from "react";
import { LayoutDashboard, Globe, Settings, LogOut, BookOpen } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../hooks/useAdminAuth";

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAdminAuth();

  const menuItems = [
    { icon: <LayoutDashboard size={18} />, label: "Dashboard", path: "/admin" },
    { icon: <Globe size={18} />, label: "Platformlar", path: "/admin/platforms" },
    { icon: <BookOpen size={18} />, label: "Blog Yazıları", path: "/admin/blogs" },
    { icon: <Settings size={18} />, label: "SEO Ayarları", path: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen bg-casino-bg flex text-slate-300">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/[0.05] bg-black/20 backdrop-blur-xl flex flex-col sticky top-0 h-screen">
        <div className="p-8 flex items-center gap-3 border-b border-white/[0.05]">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <span className="text-white font-bold">N</span>
          </div>
          <span className="text-xl font-display font-semibold text-white tracking-tight">NEXUS <span className="text-indigo-500 font-light text-sm uppercase ml-1">Admin</span></span>
        </div>

        <nav className="flex-1 p-6 space-y-2 mt-4">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl text-[11px] font-bold uppercase tracking-widest transition-all ${isActive
                    ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/10 border border-indigo-500/20"
                    : "text-slate-500 hover:text-white hover:bg-white/[0.03]"
                  }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/[0.05]">
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="flex items-center gap-3 px-5 py-3.5 rounded-2xl text-[11px] font-bold uppercase tracking-widest text-slate-500 hover:text-red-400 hover:bg-red-400/5 transition-all w-full text-left"
          >
            <LogOut size={18} />
            Siteden Çık
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-black/5">
        <header className="h-20 border-b border-white/[0.05] flex items-center justify-between px-10 bg-black/20 backdrop-blur-md">
          <h2 className="text-[10px] font-extrabold text-slate-500 uppercase tracking-[0.3em]">
            {menuItems.find((m) => m.path === location.pathname)?.label || "YÖNETİM PANELİ"}
          </h2>
          <div className="flex items-center gap-6">
            <div className="h-6 w-[1px] bg-white/10" />
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <div className="text-[11px] font-bold text-white uppercase tracking-wider">Administrator</div>
                <div className="text-[9px] text-slate-500 font-medium">nexus.support@active</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 p-[1px] shadow-lg shadow-indigo-600/10">
                <div className="w-full h-full bg-[#050505] rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xs">AD</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
}
