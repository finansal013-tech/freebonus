import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, FileText, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import React from 'react';
import { FileUpload } from "../components/FileUpload";

interface Blog {
    id: number;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    image: string;
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    canonicalUrl: string;
    ogImage: string;
    status: string;
    createdAt: string;
}

export default function BlogManagement() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
    const [searchTerm, setSearchTerm] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        content: "",
        excerpt: "",
        image: "",
        seoTitle: "",
        seoDescription: "",
        seoKeywords: "",
        canonicalUrl: "",
        ogImage: ""
    });

    const fetchBlogs = () => {
        fetch("http://localhost:3001/api/blogs")
            .then((res) => res.json())
            .then((data) => setBlogs(data))
            .catch(() => setBlogs([]));
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingBlog
            ? `http://localhost:3001/api/blogs/${editingBlog.id}`
            : "http://localhost:3001/api/blogs";

        const method = editingBlog ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        }).then(() => {
            setIsModalOpen(false);
            setEditingBlog(null);
            setFormData({
                title: "", slug: "", content: "", excerpt: "", image: "", seoTitle: "", seoDescription: "",
                seoKeywords: "", canonicalUrl: "", ogImage: ""
            });
            fetchBlogs();
        });
    };

    const handleDelete = (id: number) => {
        if (confirm("Bu yazıyı silmek istediğinize emin misiniz?")) {
            fetch(`http://localhost:3001/api/blogs/${id}`, { method: "DELETE" })
                .then(() => fetchBlogs());
        }
    };

    const handleEdit = (b: Blog) => {
        setEditingBlog(b);
        setFormData({
            title: b.title,
            slug: b.slug,
            content: b.content,
            excerpt: b.excerpt,
            image: b.image,
            seoTitle: b.seoTitle || "",
            seoDescription: b.seoDescription || "",
            seoKeywords: b.seoKeywords || "",
            canonicalUrl: b.canonicalUrl || "",
            ogImage: b.ogImage || ""
        });
        setIsModalOpen(true);
    };

    const quillModules = {
        toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['link', 'image'],
            ['clean']
        ],
    };

    const filteredBlogs = blogs.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input
                        type="text"
                        placeholder="Yazı ara..."
                        className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-all font-light"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button
                    onClick={() => {
                        setEditingBlog(null);
                        setFormData({
                            title: "", slug: "", content: "", excerpt: "", image: "", seoTitle: "", seoDescription: "",
                            seoKeywords: "", canonicalUrl: "", ogImage: ""
                        });
                        setIsModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all text-[10px] tracking-widest uppercase shadow-xl shadow-indigo-600/10"
                >
                    <Plus size={16} />
                    YENİ YAZI
                </button>
            </div>

            <div className="glass-thin rounded-2xl border border-white/[0.05] overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-white/[0.02] border-b border-white/[0.05]">
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Yazı</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">İşlemler</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.02]">
                        {filteredBlogs.map((b) => (
                            <tr key={b.id} className="hover:bg-white/[0.01] transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center font-bold text-indigo-400 overflow-hidden">
                                            {b.image ? (
                                                <img src={`http://localhost:3001${b.image}`} alt={b.title} className="w-full h-full object-cover" />
                                            ) : (
                                                <FileText size={18} />
                                            )}
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-white">{b.title}</div>
                                            <div className="text-[10px] text-slate-500 font-light">{b.slug}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2 text-right">
                                        <button onClick={() => handleEdit(b)} className="p-2 text-slate-500 hover:text-white transition-colors bg-white/5 rounded-lg border border-white/5">
                                            <Edit2 size={14} />
                                        </button>
                                        <button onClick={() => handleDelete(b.id)} className="p-2 text-slate-500 hover:text-red-400 transition-colors bg-white/5 rounded-lg border border-white/5">
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredBlogs.length === 0 && (
                    <div className="py-20 text-center text-slate-500 font-display italic">
                        Yazı bulunamadı.
                    </div>
                )}
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-casino-bg border border-white/[0.1] rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl h-[90vh] flex flex-col"
                        >
                            <div className="p-8 border-b border-white/[0.05] flex items-center justify-between bg-black/20">
                                <h3 className="text-xl font-display font-semibold text-white">
                                    {editingBlog ? "Yazıyı Düzenle" : "Yeni Yazı"}
                                </h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white transition-colors"><X size={24} /></button>
                            </div>

                            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Başlık</label>
                                            <input
                                                required
                                                className="w-full bg-white/[0.02] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                                                value={formData.title}
                                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Slug</label>
                                            <input
                                                required
                                                className="w-full bg-white/[0.02] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                                                value={formData.slug}
                                                onChange={e => setFormData({ ...formData, slug: e.target.value })}
                                            />
                                        </div>
                                        <FileUpload
                                            label="Öne Çıkan Görsel"
                                            currentValue={formData.image}
                                            onUploadSuccess={(url) => setFormData({ ...formData, image: url })}
                                        />
                                    </div>

                                    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] space-y-4">
                                        <h4 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                                            <FileText size={12} />
                                            Yazı SEO Ayarları
                                        </h4>
                                        <div className="space-y-2">
                                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">SEO Başlığı</label>
                                            <input
                                                className="w-full bg-white/5 border border-white/5 rounded-lg p-2.5 text-xs text-white"
                                                value={formData.seoTitle}
                                                onChange={e => setFormData({ ...formData, seoTitle: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">SEO Anahtar Kelimeler</label>
                                            <input
                                                className="w-full bg-white/5 border border-white/5 rounded-lg p-2.5 text-xs text-white"
                                                value={formData.seoKeywords}
                                                onChange={e => setFormData({ ...formData, seoKeywords: e.target.value })}
                                                placeholder="anahtar, kelimeler..."
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Canonical URL</label>
                                            <input
                                                className="w-full bg-white/5 border border-white/5 rounded-lg p-2.5 text-xs text-white"
                                                value={formData.canonicalUrl}
                                                onChange={e => setFormData({ ...formData, canonicalUrl: e.target.value })}
                                                placeholder="https://..."
                                            />
                                        </div>
                                        <FileUpload
                                            label="Sosyal Paylaşım Görseli (OG Image)"
                                            currentValue={formData.ogImage}
                                            onUploadSuccess={(url) => setFormData({ ...formData, ogImage: url })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">İçerik</label>
                                    <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/[0.05] text-white">
                                        <ReactQuill
                                            theme="snow"
                                            modules={quillModules}
                                            value={formData.content}
                                            onChange={(content) => setFormData({ ...formData, content: content })}
                                            className="min-h-[300px]"
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 text-sm tracking-widest uppercase">
                                    YAZIYI KAYDET VE YAYINLA
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
