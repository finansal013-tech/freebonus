import { useState, useEffect } from "react";
import React from 'react';
import { Save, Globe, Type, Image as LucideImage, Key, FileText, Star } from "lucide-react";
import { motion } from "motion/react";
import { FileUpload } from "../components/FileUpload";

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        siteTitle: "",
        metaDescription: "",
        keywords: "",
        baseUrl: "",
        blogPageTitle: "",
        blogPageDescription: "",
        blogPageKeywords: "",
        logoUrl: "",
        faviconUrl: "",
        headerLogoUrl: "",
        footerLogoUrl: ""
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetch("http://localhost:3001/api/settings")
            .then(res => res.json())
            .then(data => {
                setSettings(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        fetch("http://localhost:3001/api/settings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(settings)
        })
            .then(() => {
                setMessage("Ayarlar başarıyla kaydedildi.");
                setSaving(false);
                setTimeout(() => setMessage(""), 3000);
            })
            .catch(err => {
                console.error(err);
                setSaving(false);
            });
    };

    if (loading) return <div className="text-slate-500 font-display italic">Yükleniyor...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-display font-bold text-white mb-1">Genel SEO & Site Ayarları</h1>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">Google SEO kurallarına uygun yapılandırma</p>
                </div>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Site Basligi */}
                    <div className="glass-thin p-8 rounded-3xl border border-white/[0.05] space-y-4">
                        <div className="flex items-center gap-3 text-indigo-400 mb-2">
                            <Type size={18} />
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Site Başlığı (Title Tag)</label>
                        </div>
                        <input
                            className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                            placeholder="Örn: NEXUS | En İyi Casino Platformları"
                            value={settings.siteTitle}
                            onChange={e => setSettings({ ...settings, siteTitle: e.target.value })}
                        />
                        <p className="text-[10px] text-slate-600 italic">Önerilen: 50-60 karakter. Marka adınızı sona ekleyin.</p>
                    </div>

                    {/* Logo URL */}
                    <div className="glass-thin p-8 rounded-3xl border border-white/[0.05] space-y-4">
                        <div className="flex items-center gap-3 text-indigo-400 mb-2">
                            <LucideImage size={18} />
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Logo URL</label>
                        </div>
                        <input
                            className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                            placeholder="https://..."
                            value={settings.logoUrl}
                            onChange={e => setSettings({ ...settings, logoUrl: e.target.value })}
                        />
                        <FileUpload
                            label="Logo Yükle"
                            currentValue={settings.logoUrl}
                            onUploadSuccess={(url) => setSettings({ ...settings, logoUrl: url })}
                        />
                    </div>

                    {/* Site Temel URL */}
                    <div className="glass-thin p-8 rounded-3xl border border-white/[0.05] space-y-4">
                        <div className="flex items-center gap-3 text-indigo-400 mb-2">
                            <Globe size={18} />
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Site Temel URL (Base URL)</label>
                        </div>
                        <input
                            className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                            placeholder="https://www.ornekdomain.com"
                            value={settings.baseUrl || ""}
                            onChange={e => setSettings({ ...settings, baseUrl: e.target.value })}
                        />
                        <p className="text-[10px] text-slate-600 italic">Canonical URL ve paylaşım linkleri için kök adres.</p>
                    </div>
                </div>

                {/* Favicon */}
                <div className="glass-thin p-8 rounded-3xl border border-white/[0.05] space-y-4">
                    <div className="flex items-center gap-3 text-indigo-400 mb-2">
                        <Star size={18} />
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Favicon</label>
                    </div>
                    <FileUpload
                        label="Favicon Yükle (16x16px önerilir)"
                        currentValue={settings.faviconUrl}
                        onUploadSuccess={(url) => setSettings({ ...settings, faviconUrl: url })}
                    />
                    <p className="text-[10px] text-slate-600 italic">Tarayıcı sekmesinde görünecek küçük simge. 16x16px veya 32x32px PNG önerilir.</p>
                </div>

                {/* Header ve Footer Logoları */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="glass-thin p-8 rounded-3xl border border-white/[0.05] space-y-4">
                        <div className="flex items-center gap-3 text-indigo-400 mb-2">
                            <LucideImage size={18} />
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Header Logo</label>
                        </div>
                        <FileUpload
                            label="Header Logo Yükle"
                            currentValue={settings.headerLogoUrl}
                            onUploadSuccess={(url) => setSettings({ ...settings, headerLogoUrl: url })}
                        />
                        <p className="text-[10px] text-slate-600 italic">Üst menüde görünen ana logo.</p>
                    </div>

                    <div className="glass-thin p-8 rounded-3xl border border-white/[0.05] space-y-4">
                        <div className="flex items-center gap-3 text-indigo-400 mb-2">
                            <LucideImage size={18} />
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Footer Logo</label>
                        </div>
                        <FileUpload
                            label="Footer Logo Yükle"
                            currentValue={settings.footerLogoUrl}
                            onUploadSuccess={(url) => setSettings({ ...settings, footerLogoUrl: url })}
                        />
                        <p className="text-[10px] text-slate-600 italic">Sayfa alt bilgisinde görünen logo.</p>
                    </div>
                </div>

                {/* Meta Aciklamasi */}
                <div className="glass-thin p-8 rounded-3xl border border-white/[0.05] space-y-4">
                    <div className="flex items-center gap-3 text-indigo-400 mb-2">
                        <Globe size={18} />
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Meta Açıklaması (Meta Description)</label>
                    </div>
                    <textarea
                        rows={4}
                        className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all font-light leading-relaxed"
                        placeholder="Sitenizin Google arama sonuçlarında görünecek kısa özeti..."
                        value={settings.metaDescription}
                        onChange={e => setSettings({ ...settings, metaDescription: e.target.value })}
                    />
                    <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-600 italic">Önerilen: 120-160 karakter.</span>
                        <span className={`${settings.metaDescription.length > 160 ? 'text-red-400' : 'text-slate-500'}`}>
                            {settings.metaDescription.length} / 160
                        </span>
                    </div>
                </div>

                {/* Anahtar Kelimeler */}
                <div className="glass-thin p-8 rounded-3xl border border-white/[0.05] space-y-4">
                    <div className="flex items-center gap-3 text-indigo-400 mb-2">
                        <Key size={18} />
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Anahtar Kelimeler (Keywords)</label>
                    </div>
                    <input
                        className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                        placeholder="kelime1, kelime2, kelime3..."
                        value={settings.keywords}
                        onChange={e => setSettings({ ...settings, keywords: e.target.value })}
                    />
                    <p className="text-[10px] text-slate-600 italic">Virgül ile ayırarak sitenizle ilgili 5-10 anahtar kelime yazın.</p>
                </div>

                {/* Blog Liste Sayfası SEO */}
                <div className="glass-thin p-8 rounded-3xl border border-indigo-500/20 space-y-4">
                    <div className="flex items-center gap-3 text-indigo-400 mb-2">
                        <FileText size={18} />
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em]">Blog Liste Sayfası SEO</label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Blog Sayfası Başlığı</label>
                            <input
                                className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                                placeholder="Örn: Blog | NEXUS Rehber"
                                value={settings.blogPageTitle || ""}
                                onChange={e => setSettings({ ...settings, blogPageTitle: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Blog Anahtar Kelimeleri</label>
                            <input
                                className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all"
                                placeholder="blog, casino haber, strateji..."
                                value={settings.blogPageKeywords || ""}
                                onChange={e => setSettings({ ...settings, blogPageKeywords: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Blog Açıklaması</label>
                        <textarea
                            rows={3}
                            className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-white text-sm focus:border-indigo-500/50 focus:outline-none transition-all font-light leading-relaxed"
                            placeholder="Blog liste sayfasında Google'da görünecek açıklama..."
                            value={settings.blogPageDescription || ""}
                            onChange={e => setSettings({ ...settings, blogPageDescription: e.target.value })}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-6 pt-4">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={saving}
                        className="flex items-center gap-3 px-12 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 disabled:opacity-50"
                    >
                        <Save size={18} />
                        {saving ? "KAYDEDİLİYOR..." : "AYARLARI KAYDET"}
                    </motion.button>

                    {message && (
                        <motion.span
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-emerald-400 text-xs font-semibold"
                        >
                            {message}
                        </motion.span>
                    )}
                </div>
            </form>
        </div>
    );
}
