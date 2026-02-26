import React, { useState, useEffect } from "react";
import { ModernHeader } from "./components/ModernHeader";
import CompactPlatformCard from "./components/CompactPlatformCard";
import { motion, AnimatePresence } from "motion/react";
import { Filter, Sparkles, TrendingUp, ChevronDown } from "lucide-react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import { AdminLayout } from "./components/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import CompanyPage from "./pages/CompanyPage";
import PlatformManagement from "./pages/PlatformManagement";
import BlogManagement from "./pages/BlogManagement";
import SettingsPage from "./pages/SettingsPage";
import BlogListPage from "./pages/BlogListPage";
import BlogPostPage from "./pages/BlogPostPage";
import Footer from "./components/Footer";
import { SEO } from "./components/SEOManager";
import { AdminLogin } from "./components/AdminLogin";
import { useAdminAuth } from "./hooks/useAdminAuth";

interface Platform {
  id: number;
  name: string;
  bonus: string;
  rating: number;
  isNew: number;
  category: string;
  logo?: string;
}

function AdminProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAdminAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-casino-bg">
        <div className="w-12 h-12 border-2 border-indigo-600/20 border-t-indigo-500 rounded-full animate-spin" />
      </div>
    );
  }
  
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" replace />;
}

function LandingPage() {
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [filteredPlatforms, setFilteredPlatforms] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("Hepsi");
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    // Kategorileri çek
    fetch("http://localhost:3001/api/categories")
      .then(res => res.json())
      .then(categoryData => {
        setCategories(categoryData);
        // Varsayılan olarak ilk kategoriyi seç
        if (categoryData.length > 0 && activeCategory === "Hepsi") {
          setActiveCategory(categoryData[0].name);
        }
      })
      .catch(err => {
        console.error("Fetch categories error:", err);
        // Fallback kategoriler
        setCategories([
          { id: 1, name: "Hepsi", slug: "hepsi", color: "#6366f1" },
          { id: 2, name: "Slot", slug: "slot", color: "#8b5cf6" },
          { id: 3, name: "Canlı", slug: "canli", color: "#ec4899" },
          { id: 4, name: "Kripto", slug: "kripto", color: "#10b981" }
        ]);
      });

    // Platformları çek
    fetch("http://localhost:3001/api/platforms")
      .then(res => res.json())
      .then(data => {
        const platformList = Array.isArray(data) ? data : [];
        setPlatforms(platformList);
        setFilteredPlatforms(platformList);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch platforms error:", err);
        setLoading(false);
      });
  }, []);

  // Kategori değişikliklerini dinle
  useEffect(() => {
    const handleCategoryChange = () => {
      fetch("http://localhost:3001/api/categories")
        .then(res => res.json())
        .then(categoryData => {
          setCategories(categoryData);
        })
        .catch(err => console.error("Category refresh error:", err));
    };

    // Custom event dinleyicisi
    window.addEventListener('categoryChange', handleCategoryChange);
    
    return () => {
      window.removeEventListener('categoryChange', handleCategoryChange);
    };
  }, []);

  useEffect(() => {
    if (activeCategory === "Hepsi") {
      setFilteredPlatforms(platforms);
    } else {
      setFilteredPlatforms(platforms.filter(p => p.category === activeCategory));
    }
  }, [activeCategory, platforms]);

  return (
    <div className="min-h-screen flex flex-col bg-casino-bg selection:bg-indigo-500 selection:text-white">
      <SEO />
      <ModernHeader />

      <main className="flex-1 w-full px-6 py-8">
        {/* Top Minimal Banner */}
        <div className="w-full glass-thin rounded-3xl p-10 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative border border-white/[0.05]">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-indigo-600/10 to-transparent pointer-events-none" />
          <div className="relative z-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-indigo-400 text-[10px] font-bold uppercase tracking-[0.4em] mb-4">
              <Sparkles size={14} />
              Özel Seçilmiş Platformlar
            </div>
            <h1 className="text-4xl lg:text-5xl font-display font-light text-white mb-4 leading-tight">
              Premium <span className="text-indigo-500 font-medium">Casino</span> & <br className="hidden lg:block" />Bahis Deneyimi
            </h1>
            <p className="text-sm text-slate-500 max-w-md font-light leading-relaxed mx-auto md:mx-0">
              Doğrulanmış oyun platformlarına, özel günlük bonuslara ve anında ödemelere erişin. Sektörün en iyileri tek bir adreste.
            </p>
          </div>
          <div className="flex gap-4 relative z-10">
            <div className="flex flex-col items-center px-8 py-4 bg-white/[0.02] border border-white/[0.05] rounded-2xl min-w-[140px] shadow-2xl">
              <div className="text-2xl font-display font-semibold text-white">{platforms.length * 15 + 342}</div>
              <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mt-1">Aktif Oyuncu</div>
            </div>
            <div className="flex flex-col items-center px-8 py-4 bg-white/5 border border-white/[0.1] rounded-2xl min-w-[140px] shadow-2xl">
              <div className="text-2xl font-display font-semibold text-indigo-400">{platforms.length}</div>
              <div className="text-[10px] text-indigo-500/60 font-bold uppercase tracking-widest mt-1">Sertifikalı Site</div>
            </div>
          </div>
        </div>

        {/* Modernized Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 pb-8 border-b border-white/[0.03]">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 bg-indigo-600/10 border border-indigo-500/20 rounded-xl px-5 py-2.5 cursor-pointer hover:bg-indigo-600/20 transition-all group">
              <TrendingUp size={14} className="text-indigo-500" />
              <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest">En Popülerler</span>
              <ChevronDown size={12} className="text-indigo-500 group-hover:translate-y-0.5 transition-transform" />
            </div>

            <div className="h-6 w-[1px] bg-white/10 mx-2 hidden md:block" />

            <div className="flex items-center gap-2 font-light">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`px-5 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all ${activeCategory === cat.name
                    ? "bg-white/10 text-white border border-white/20 shadow-lg"
                    : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                    }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-[11px] font-bold text-slate-400 hover:text-white hover:border-white/20 transition-all lowercase italic">
              <Filter size={14} />
              sırala
            </button>
          </div>
        </div>

        {loading ? (
          <div className="h-96 flex flex-col items-center justify-center gap-4 text-slate-500">
            <div className="w-12 h-12 border-2 border-indigo-600/20 border-t-indigo-500 rounded-full animate-spin" />
            <span className="font-display italic text-sm">Platformlar hazırlanıyor...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
            <AnimatePresence>
              {filteredPlatforms.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <CompactPlatformCard platform={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {filteredPlatforms.length === 0 && !loading && (
          <div className="h-64 flex items-center justify-center text-slate-500 font-display italic bg-white/[0.01] rounded-3xl border border-dashed border-white/10">
            Bu kategoride henüz platform bulunamadı.
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  const { isAuthenticated, login } = useAdminAuth();
  
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/company/:slugOrId" element={<CompanyPage />} />
      <Route path="/blog" element={<BlogListPage />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />
      
      {/* Admin Routes */}
      <Route path="/admin/login" element={
        isAuthenticated ? <Navigate to="/admin" replace /> : <AdminLogin onLogin={login} />
      } />
      
      <Route path="/admin/*" element={
        <AdminProtectedRoute>
          <AdminLayout>
            <Routes>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="/platforms" element={<PlatformManagement />} />
              <Route path="/blogs" element={<BlogManagement />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </AdminLayout>
        </AdminProtectedRoute>
      } />
    </Routes>
  );
}
