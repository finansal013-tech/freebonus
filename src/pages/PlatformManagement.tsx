import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Search, X, Star, FileText, Layout, Image as ImageIcon, Copy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import React from 'react';
import { FileUpload } from "../components/FileUpload";
import { CategoryManager } from "../components/CategoryManager";

interface Platform {
    id: number;
    name: string;
    bonus: string;
    rating: number;
    isNew: number;
    description: string;
    url: string;
    category: string;
    tags: string;
    terms: string;
    logo: string;
    heroImage: string;
    seoTitle: string;
    seoDescription: string;
    securityScore: string;
    paymentSpeed: string;
    license: string;
    editorNote: string;
    pros: string;
    cons: string;
    seoKeywords: string;
    canonicalUrl: string;
    ogImage: string;
    slug: string;
}

export default function PlatformManagement() {
    const [platforms, setPlatforms] = useState<Platform[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlatform, setEditingPlatform] = useState<Platform | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [categories, setCategories] = useState<any[]>([]);
    const [showCategoryManager, setShowCategoryManager] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        bonus: "",
        rating: 5,
        isNew: false,
        description: "",
        url: "",
        category: "Hepsi",
        tags: "",
        terms: "",
        logo: "",
        heroImage: "",
        seoTitle: "",
        seoDescription: "",
        securityScore: "9.8/10",
        paymentSpeed: "1-15 Dakika",
        license: "Curacao",
        pros: "",
        cons: "",
        seoKeywords: "",
        canonicalUrl: "",
        ogImage: "",
        slug: ""
    });

    const fetchPlatforms = () => {
        fetch("http://localhost:3001/api/platforms")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) setPlatforms(data);
                else setPlatforms([]);
            })
            .catch(() => setPlatforms([]));
    };

    useEffect(() => {
        fetchPlatforms();
        fetchCategories();
    }, []);

    const fetchCategories = () => {
        fetch("http://localhost:3001/api/categories")
            .then(res => res.json())
            .then(data => setCategories(data))
            .catch(err => console.error("Categories fetch error:", err));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingPlatform
            ? `http://localhost:3001/api/platforms/${editingPlatform.id}`
            : "http://localhost:3001/api/platforms";

        const method = editingPlatform ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        }).then(() => {
            setIsModalOpen(false);
            resetForm();
            fetchPlatforms();
        });
    };

    const resetForm = () => {
        setEditingPlatform(null);
        setFormData({
            name: "", bonus: "", rating: 5, isNew: false, description: "", url: "", category: "Hepsi", tags: "", terms: "", logo: "", heroImage: "", seoTitle: "", seoDescription: "",
            securityScore: "9.8/10", paymentSpeed: "1-15 Dakika", license: "Curacao", pros: "", cons: "",
            seoKeywords: "", canonicalUrl: "", ogImage: "", slug: ""
        });
    };

    const handleDelete = (id: number) => {
        if (confirm("Bu platformu silmek istediğinize emin misiniz?")) {
            fetch(`http://localhost:3001/api/platforms/${id}`, { method: "DELETE" })
                .then(() => fetchPlatforms());
        }
    };

    const mapPlatformToForm = (p: Platform, overrides?: Partial<typeof formData>) => ({
        name: p.name,
        bonus: p.bonus,
        rating: p.rating,
        isNew: p.isNew === 1,
        description: p.description || "",
        url: p.url || "",
        category: p.category || "Hepsi",
        tags: p.tags || "",
        terms: p.terms || "",
        logo: p.logo || "",
        heroImage: p.heroImage || "",
        seoTitle: p.seoTitle || "",
        seoDescription: p.seoDescription || "",
        securityScore: p.securityScore || "9.8/10",
        paymentSpeed: p.paymentSpeed || "1-15 Dakika",
        license: p.license || "Curacao",
        pros: p.pros || "",
        cons: p.cons || "",
        seoKeywords: p.seoKeywords || "",
        canonicalUrl: p.canonicalUrl || "",
        ogImage: p.ogImage || "",
        slug: p.slug || "",
        ...overrides,
    });

    const handleEdit = (p: Platform) => {
        setEditingPlatform(p);
        setFormData(mapPlatformToForm(p));
        setIsModalOpen(true);
    };

    const handleDuplicate = (p: Platform) => {
        setEditingPlatform(null);
        const copyName = `${p.name} Kopya`;
        setFormData(
            mapPlatformToForm(p, {
                name: copyName,
                slug: "",
            })
        );
        setIsModalOpen(true);
    };

    const quillModules = {
        toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['link', 'image', 'clean']
        ],
    };

    const filteredPlatforms = platforms.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input
                        type="text"
                        placeholder="Platform ara..."
                        className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-all font-light"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowCategoryManager(true)}
                        className="flex items-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-all text-[10px] tracking-widest uppercase shadow-xl shadow-purple-600/10"
                    >
                        <Layout size={14} />
                        KATEGORİLER
                    </button>
                    <button
                        onClick={() => {
                            resetForm();
                            setIsModalOpen(true);
                        }}
                        className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all text-[10px] tracking-widest uppercase shadow-xl shadow-indigo-600/10"
                    >
                        <Plus size={16} />
                        YENİ PLATFORM
                    </button>
                </div>
            </div>

            <div className="glass-thin rounded-2xl border border-white/[0.05] overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-white/[0.02] border-b border-white/[0.05]">
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Platform</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Kategori</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">İşlemler</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.02]">
                        {filteredPlatforms.map((p) => (
                            <tr key={p.id} className="hover:bg-white/[0.01] transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center font-bold text-indigo-400 overflow-hidden">
                                            {p.logo ? (
                                                <img src={`http://localhost:3001${p.logo}`} alt={p.name} className="w-full h-full object-cover" />
                                            ) : (
                                                p.name[0]
                                            )}
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-white">{p.name}</div>
                                            <div className="text-[10px] text-slate-500 font-light">{p.bonus}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/5 px-2 py-0.5 rounded">
                                        {p.category}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button onClick={() => handleEdit(p)} className="p-2 text-slate-500 hover:text-white transition-colors bg-white/5 rounded-lg border border-white/5">
                                            <Edit2 size={14} />
                                        </button>
                                        <button onClick={() => handleDuplicate(p)} className="p-2 text-slate-500 hover:text-indigo-400 transition-colors bg-white/5 rounded-lg border border-white/5" title="Kopyala">
                                            <Copy size={14} />
                                        </button>
                                        <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-500 hover:text-red-400 transition-colors bg-white/5 rounded-lg border border-white/5">
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredPlatforms.length === 0 && (
                    <div className="py-20 text-center text-slate-500 font-display italic">
                        Platform bulunamadı.
                    </div>
                )}
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/95 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-casino-bg border border-white/[0.1] rounded-[40px] w-full max-w-5xl overflow-hidden shadow-2xl h-[92vh] flex flex-col"
                        >
                            <div className="p-8 border-b border-white/[0.05] flex items-center justify-between bg-white/[0.02]">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
                                        <Layout size={20} className="text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-display font-semibold text-white">
                                            {editingPlatform ? "Platformu Düzenle" : "Yeni Platform Oluştur"}
                                        </h3>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Tüm alanları eksiksiz doldurun</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 text-slate-500 hover:text-white transition-all"><X size={20} /></button>
                            </div>

                            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
                                <section className="space-y-6">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                        <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Temel Bilgiler</h4>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Platform Adı</label>
                                            <input
                                                required
                                                className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="Örn: MarsBahis"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Bonus Teklifi</label>
                                            <input
                                                required
                                                className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                                                value={formData.bonus}
                                                onChange={e => setFormData({ ...formData, bonus: e.target.value })}
                                                placeholder="Örn: 5000 TL Hoşgeldin Bonusu"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Kategori</label>
                                                <select
                                                    className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm focus:border-indigo-500/50 appearance-none"
                                                    value={formData.category}
                                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                                >
                                                    {categories.map((cat) => (
                                                        <option key={cat.id} value={cat.name}>
                                                            {cat.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Rating (1-5)</label>
                                                <input
                                                    type="number" min="1" max="5"
                                                    className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm"
                                                    value={formData.rating}
                                                    onChange={e => setFormData({ ...formData, rating: parseInt(e.target.value) })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <section className="space-y-6">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                        <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Performans Verileri</h4>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Güvenlik Skoru</label>
                                            <input
                                                className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                                                value={formData.securityScore}
                                                onChange={e => setFormData({ ...formData, securityScore: e.target.value })}
                                                placeholder="Örn: 9.8/10"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ödeme Hızı</label>
                                            <input
                                                className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                                                value={formData.paymentSpeed}
                                                onChange={e => setFormData({ ...formData, paymentSpeed: e.target.value })}
                                                placeholder="Örn: 1-15 Dakika"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Lisans</label>
                                            <input
                                                className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                                                value={formData.license}
                                                onChange={e => setFormData({ ...formData, license: e.target.value })}
                                                placeholder="Örn: Curacao"
                                            />
                                        </div>
                                    </div>
                                </section>

                                <section className="space-y-6">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                        <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Medya Yönetimi</h4>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <FileUpload
                                            label="Platform Logosu (1:1)"
                                            currentValue={formData.logo}
                                            onUploadSuccess={(url) => setFormData({ ...formData, logo: url })}
                                        />
                                        <FileUpload
                                            label="Hero Kapak Görseli (16:9)"
                                            currentValue={formData.heroImage}
                                            onUploadSuccess={(url) => setFormData({ ...formData, heroImage: url })}
                                        />
                                    </div>
                                </section>

                                <section className="space-y-6">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                        <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Detaylı İçerik</h4>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Şirket Hakkında (5000+ Kelime Destekli)</label>
                                        <div className="bg-white/[0.02] rounded-[32px] overflow-hidden border border-white/[0.05] text-white min-h-[400px]">
                                            <ReactQuill
                                                theme="snow"
                                                modules={quillModules}
                                                value={formData.description}
                                                onChange={(content) => setFormData({ ...formData, description: content })}
                                                className="quill-editor"
                                            />
                                        </div>
                                    </div>


                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-emerald-500/60 uppercase tracking-widest">Avantajlar (Pros) - Her satıra bir tane</label>
                                            <textarea
                                                rows={4}
                                                className="w-full bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 text-white text-sm focus:border-emerald-500/30 focus:outline-none transition-all"
                                                value={formData.pros}
                                                onChange={e => setFormData({ ...formData, pros: e.target.value })}
                                                placeholder="Hızlı ödemeler&#10;Yüksek limitler..."
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-red-500/60 uppercase tracking-widest">Dezavantajlar (Cons) - Her satıra bir tane</label>
                                            <textarea
                                                rows={4}
                                                className="w-full bg-red-500/5 border border-red-500/10 rounded-2xl p-4 text-white text-sm focus:border-red-500/30 focus:outline-none transition-all"
                                                value={formData.cons}
                                                onChange={e => setFormData({ ...formData, cons: e.target.value })}
                                                placeholder="Az bonus seçeneği&#10;Yavaş destek..."
                                            />
                                        </div>
                                    </div>
                                </section>

                                <section className="space-y-6">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                        <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Ek Özellikler & Şartlar</h4>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Referans Linki (URL)</label>
                                            <input className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm" value={formData.url} onChange={e => setFormData({ ...formData, url: e.target.value })} placeholder="https://..." />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Etiketler (Virgülle ayırın)</label>
                                            <input className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm" value={formData.tags} onChange={e => setFormData({ ...formData, tags: e.target.value })} placeholder="bonus, slot, güvenilir..." />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Genel Şartlar (Önemli Notlar)</label>
                                        <textarea
                                            rows={2}
                                            className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 text-white text-sm"
                                            value={formData.terms}
                                            onChange={e => setFormData({ ...formData, terms: e.target.value })}
                                            placeholder="Genel kural ve şartlar geçerlidir..."
                                        />
                                    </div>
                                </section>

                                <section className="p-8 rounded-[32px] bg-indigo-600/5 border border-indigo-500/10 space-y-6">
                                    <h4 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                                        <FileText size={14} />
                                        Platform SEO Ayarları
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Özel Sayfa Başlığı</label>
                                            <input
                                                className="w-full bg-black/20 border border-white/5 rounded-xl p-4 text-xs text-white"
                                                value={formData.seoTitle}
                                                onChange={e => setFormData({ ...formData, seoTitle: e.target.value })}
                                                placeholder="Google'da görünecek başlık"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Anahtar Kelimeler (Keywords)</label>
                                            <input
                                                className="w-full bg-black/20 border border-white/5 rounded-xl p-4 text-xs text-white"
                                                value={formData.seoKeywords}
                                                onChange={e => setFormData({ ...formData, seoKeywords: e.target.value })}
                                                placeholder="casino, bonus, bet..."
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[9px] text-indigo-400 uppercase tracking-widest font-bold">Özel Sayfa URL (Slug)</label>
                                            <input
                                                className="w-full bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 text-xs text-white focus:border-indigo-500/50 outline-none"
                                                value={formData.slug}
                                                onChange={e => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                                                placeholder="viza-bet-inceleme"
                                            />
                                            <p className="text-[9px] text-slate-500 italic">Örn: vizabet (Boş bırakırsanız ID kullanılır)</p>
                                        </div>
                                        <div className="space-y-2 lg:col-span-2">
                                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Özel Sayfa Açıklaması (Meta Description)</label>
                                            <textarea
                                                rows={2}
                                                className="w-full bg-black/20 border border-white/5 rounded-xl p-4 text-xs text-white"
                                                value={formData.seoDescription}
                                                onChange={e => setFormData({ ...formData, seoDescription: e.target.value })}
                                                placeholder="Google'da görünecek kısa açıklama"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Canonical URL (Örn: https://...)</label>
                                            <input
                                                className="w-full bg-black/20 border border-white/5 rounded-xl p-4 text-xs text-white"
                                                value={formData.canonicalUrl}
                                                onChange={e => setFormData({ ...formData, canonicalUrl: e.target.value })}
                                                placeholder="https://mysite.com/page"
                                            />
                                        </div>
                                        <FileUpload
                                            label="Sosyal Medya Paylaşım Görseli (OG Image)"
                                            currentValue={formData.ogImage}
                                            onUploadSuccess={(url) => setFormData({ ...formData, ogImage: url })}
                                        />
                                    </div>
                                </section>

                                <button type="submit" className="w-full py-6 bg-indigo-600 hover:bg-indigo-500 text-white rounded-3xl font-bold transition-all shadow-2xl shadow-indigo-600/20 text-sm tracking-widest uppercase">
                                    {editingPlatform ? "DEĞİŞİKLİKLERİ KAYDET" : "PLATFORMU OLUŞTUR VE YAYINLA"}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Kategori Yönetimi Modal */}
            <AnimatePresence>
                {showCategoryManager && (
                    <div className="fixed inset-0 z-[65] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-casino-bg border border-white/[0.1] rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl h-[90vh] flex flex-col"
                        >
                            <div className="p-6 border-b border-white/[0.05] flex items-center justify-between bg-white/[0.02]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
                                        <Layout size={20} className="text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-display font-semibold text-white">Kategori Yönetimi</h3>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Platform kategorilerini özelleştirin</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setShowCategoryManager(false)}
                                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 text-slate-500 hover:text-white transition-all"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                                <CategoryManager onCategoriesChange={fetchCategories} />
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
