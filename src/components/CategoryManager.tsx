import { useState, useEffect } from "react";
import { Plus, X, Edit3, Save, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Category {
  id: number;
  name: string;
  slug: string;
  color: string;
  createdAt: string;
}

interface CategoryManagerProps {
  onCategoriesChange?: () => void;
}

export function CategoryManager({ onCategoriesChange }: CategoryManagerProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newCategory, setNewCategory] = useState({ name: "", color: "#6366f1" });

  // Renk paleti
  const colorPalette = [
    "#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f59e0b",
    "#10b981", "#06b6d4", "#3b82f6", "#8b5cf6", "#d946ef"
  ];

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = () => {
    fetch("http://localhost:3001/api/categories")
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Categories fetch error:", err);
        // Varsayılan kategoriler
        setCategories([
          { id: 1, name: "Hepsi", slug: "hepsi", color: "#6366f1", createdAt: new Date().toISOString() },
          { id: 2, name: "Slot", slug: "slot", color: "#8b5cf6", createdAt: new Date().toISOString() },
          { id: 3, name: "Canlı", slug: "canli", color: "#ec4899", createdAt: new Date().toISOString() },
          { id: 4, name: "Kripto", slug: "kripto", color: "#10b981", createdAt: new Date().toISOString() }
        ]);
        setLoading(false);
      });
  };

  const handleAddCategory = () => {
    if (!newCategory.name.trim()) return;
    
    const categoryData = {
      name: newCategory.name.trim(),
      slug: newCategory.name.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      color: newCategory.color
    };

    fetch("http://localhost:3001/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(categoryData)
    })
      .then(() => {
        setNewCategory({ name: "", color: "#6366f1" });
        setIsAdding(false);
        fetchCategories();
        if (onCategoriesChange) onCategoriesChange();
        // Custom event gönder
        window.dispatchEvent(new CustomEvent('categoryChange'));
      })
      .catch(err => console.error("Add category error:", err));
  };

  const handleUpdateCategory = (id: number, name: string, color: string) => {
    if (!name.trim()) return;
    
    const categoryData = {
      name: name.trim(),
      slug: name.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      color
    };

    fetch(`http://localhost:3001/api/categories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(categoryData)
    })
      .then(() => {
        setEditingId(null);
        fetchCategories();
        if (onCategoriesChange) onCategoriesChange();
        // Custom event gönder
        window.dispatchEvent(new CustomEvent('categoryChange'));
      })
      .catch(err => console.error("Update category error:", err));
  };

  const handleDeleteCategory = (id: number) => {
    if (confirm("Bu kategoriyi silmek istediğinize emin misiniz?")) {
      fetch(`http://localhost:3001/api/categories/${id}`, { method: "DELETE" })
        .then(() => {
          fetchCategories();
          if (onCategoriesChange) onCategoriesChange();
          // Custom event gönder
          window.dispatchEvent(new CustomEvent('categoryChange'));
        })
        .catch(err => console.error("Delete category error:", err));
    }
  };

  const getCategoryById = (id: number) => {
    return categories.find(c => c.id === id);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10">
        <div className="w-6 h-6 border-2 border-indigo-600/20 border-t-indigo-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Başlık ve Ekle Butonu */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-display font-semibold text-white">Kategori Yönetimi</h3>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-medium mt-1">
            Platform kategorilerini özelleştirin
          </p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all text-[10px] tracking-widest uppercase shadow-lg shadow-indigo-600/10"
        >
          <Plus size={14} />
          YENİ KATEGORİ
        </button>
      </div>

      {/* Kategori Listesi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {categories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-thin rounded-2xl p-4 border border-white/[0.05] relative group hover:border-white/10 transition-all"
            >
              {editingId === category.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    defaultValue={category.name}
                    className="w-full bg-white/[0.03] border border-white/[0.05] rounded-lg p-2 text-white text-sm focus:border-indigo-500/50 focus:outline-none"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleUpdateCategory(category.id, (e.target as HTMLInputElement).value, category.color);
                      }
                      if (e.key === 'Escape') {
                        setEditingId(null);
                      }
                    }}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const input = document.querySelector(`input[value="${category.name}"]`) as HTMLInputElement;
                        if (input) handleUpdateCategory(category.id, input.value, category.color);
                      }}
                      className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all"
                    >
                      <Save size={12} className="mx-auto" />
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="flex-1 py-1.5 bg-slate-600 hover:bg-slate-500 text-white rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all"
                    >
                      <X size={12} className="mx-auto" />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: category.color }}
                    >
                      {category.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-white truncate">{category.name}</h4>
                      <span className="text-[9px] text-slate-500 font-mono">{category.slug}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                    <div className="flex gap-1">
                      <button
                        onClick={() => setEditingId(category.id)}
                        className="p-1.5 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all"
                        title="Düzenle"
                      >
                        <Edit3 size={12} />
                      </button>
                      {category.id > 4 && ( // Varsayılan kategorileri silme
                        <button
                          onClick={() => handleDeleteCategory(category.id)}
                          className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                          title="Sil"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Yeni Kategori Ekle Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-casino-bg border border-white/[0.1] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/[0.05] bg-white/[0.02]">
                <h3 className="text-xl font-display font-semibold text-white flex items-center gap-2">
                  <Plus size={20} className="text-indigo-500" />
                  Yeni Kategori Oluştur
                </h3>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Kategori Adı</label>
                  <input
                    type="text"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                    placeholder="Örn: Spor Bahisleri"
                    autoFocus
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Renk Seçimi</label>
                  <div className="grid grid-cols-5 gap-2">
                    {colorPalette.map((color) => (
                      <button
                        key={color}
                        onClick={() => setNewCategory({ ...newCategory, color })}
                        className={`w-10 h-10 rounded-lg border-2 transition-all ${newCategory.color === color ? 'border-white scale-110' : 'border-white/20 hover:border-white/50'}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleAddCategory}
                    disabled={!newCategory.name.trim()}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm uppercase tracking-wider"
                  >
                    Ekle
                  </button>
                  <button
                    onClick={() => {
                      setIsAdding(false);
                      setNewCategory({ name: "", color: "#6366f1" });
                    }}
                    className="px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white rounded-xl font-bold transition-all text-sm uppercase tracking-wider"
                  >
                    İptal
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}