import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Shield, Zap, Info, ArrowLeft, ExternalLink, ChevronRight, Menu, List, X } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { SEO } from "../components/SEOManager";
import { ModernHeader } from "../components/ModernHeader";
import Footer from "../components/Footer";
import React from 'react';

interface Platform {
    id: number;
    name: string;
    bonus: string;
    rating: number;
    description: string;
    url: string;
    category: string;
    tags: string;
    terms: string;
    logo?: string;
    heroImage?: string;
    seoTitle?: string;
    seoDescription?: string;
    securityScore?: string;
    paymentSpeed?: string;
    license?: string;
    editorNote?: string;
    pros?: string;
    cons?: string;
    seoKeywords?: string;
    canonicalUrl?: string;
    ogImage?: string;
    slug?: string;
}

export default function CompanyPage() {
    const { slugOrId } = useParams();
    const [platform, setPlatform] = useState<Platform | null>(null);
    const [loading, setLoading] = useState(true);
    const contentRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        console.log("Fetching platform data for:", slugOrId);
        fetch(`http://localhost:3001/api/platforms/${slugOrId}`)
            .then(res => res.json())
            .then(data => {
                console.log("Platform data received:", data);
                setPlatform(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Platform fetch error:", err);
                setLoading(false);
            });
    }, [slugOrId]);

    if (loading) return (
        <div className="min-h-screen bg-casino-bg flex flex-col pt-24 items-center">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-slate-500 font-display animate-pulse tracking-widest text-[10px] font-bold">Veriler Getiriliyor...</p>
        </div>
    );
    if (!platform) return <div className="min-h-screen text-white flex items-center justify-center font-display">Platform bulunamadı.</div>;

    const tags = platform.tags ? platform.tags.split(',').map(t => t.trim()) : [];

    // Calculate reading time
    const wordCount = (platform.description?.split(/\s+/).length || 0);
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    return (
        <div className="min-h-screen bg-casino-bg pb-24 relative">
            <SEO
                title={platform.seoTitle || `${platform.name} İncelemesi | NEXUS`}
                description={platform.seoDescription || `${platform.name} hakkında detaylı bilgiler, bonuslar ve kullanıcı yorumları.`}
                keywords={platform.seoKeywords}
                canonical={platform.canonicalUrl}
                ogImage={platform.ogImage}
            />
            <ModernHeader />

            {/* Reading Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-indigo-500 origin-left z-[100]"
                style={{ scaleX }}
            />

            {/* Hero Section */}
            <div className="relative h-[65vh] w-full overflow-hidden bg-black">
                {platform.heroImage ? (
                    <img
                        src={`http://localhost:3001${platform.heroImage}`}
                        alt={platform.name}
                        className="w-full h-full object-cover opacity-30 scale-105"
                    />
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-casino-bg to-casino-bg" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-casino-bg via-transparent to-black/20" />

                <div className="absolute inset-0 flex items-center justify-center p-6">
                    <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
                        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-all text-xs font-bold tracking-widest mb-10 group bg-white/5 px-4 py-2 rounded-full border border-white/5 backdrop-blur-md">
                            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                            Listeye Dön
                        </Link>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-heavy rounded-[3rem] p-8 md:p-12 border border-white/10 w-full max-w-4xl shadow-2xl relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

                            <div className="flex flex-col md:flex-row items-center md:items-start gap-10 relative z-10">
                                {/* Logo Wrapper */}
                                <div className="w-28 h-28 md:w-40 md:h-40 rounded-[2.5rem] bg-indigo-600/10 backdrop-blur-xl border border-white/20 p-1 overflow-hidden shadow-2xl flex-shrink-0 relative">
                                    <div className="w-full h-full rounded-[2.3rem] bg-indigo-600/20 flex items-center justify-center font-bold text-white text-5xl overflow-hidden">
                                        {platform.logo ? (
                                            <img src={`http://localhost:3001${platform.logo}`} alt={platform.name} className="w-full h-full object-cover" />
                                        ) : (
                                            platform.name[0]
                                        )}
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white px-4 py-1.5 rounded-xl text-[10px] font-bold shadow-lg border border-white/20">
                                        {platform.rating}.0
                                    </div>
                                </div>

                                {/* Content Wrapper */}
                                <div className="flex-1 text-center md:text-left space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                            <span className="text-[10px] font-bold text-indigo-400 tracking-[0.2em] bg-indigo-500/10 px-4 py-1.5 rounded-full border border-indigo-500/10 backdrop-blur-sm">
                                                {platform.category}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-500 tracking-widest border border-white/5 px-4 py-1.5 rounded-full">
                                                {readingTime} dk okuma
                                            </span>
                                        </div>
                                        <h1 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tighter leading-tight">
                                            {platform.name}
                                        </h1>
                                        <p className="text-slate-400 font-light text-lg md:text-xl max-w-xl leading-relaxed">
                                            {platform.bonus}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-center md:justify-start gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={18} className={i < platform.rating ? "fill-amber-400 text-amber-400" : "text-slate-800"} />
                                        ))}
                                        <span className="text-slate-600 ml-2 text-xs font-medium">({platform.rating} inceleme puanı)</span>
                                    </div>
                                </div>

                                {/* Action Wrapper */}
                                <div className="flex flex-col gap-4 w-full md:w-auto shrink-0 justify-center">
                                    <a
                                        href={platform.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-3 shadow-2xl shadow-indigo-600/30 text-sm tracking-widest hover:scale-[1.02] active:scale-[0.98] group/btn"
                                    >
                                        Siteye Git
                                        <ExternalLink size={18} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                    </a>
                                    {platform.terms && (
                                        <p className="text-[9px] text-slate-600 text-center font-medium tracking-tight max-w-[150px] mx-auto">
                                            * {platform.terms}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
                {/* Left Content */}
                <div className="lg:col-span-8 space-y-12">
                    <section className="glass-thin rounded-[40px] border border-white/[0.05] p-10 md:p-14 overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 opacity-5 p-12 -mr-12 -mt-12">
                            <Zap size={200} className="text-white" />
                        </div>

                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                                <Info size={20} />
                            </div>
                            <h2 className="text-xl font-display font-bold text-white tracking-[0.4em] shimmer-text">Platform İncelemesi</h2>
                        </div>

                        <div
                            ref={contentRef}
                            className="prose prose-invert prose-p:text-slate-400 prose-p:text-lg prose-p:leading-[1.8] prose-p:font-light prose-headings:text-white prose-headings:font-display prose-headings:font-bold prose-strong:text-white prose-strong:font-bold prose-ul:text-slate-400 prose-li:mb-2 max-w-none prose-a:text-indigo-400 hover:prose-a:text-indigo-300 transition-colors break-words overflow-hidden"
                            dangerouslySetInnerHTML={{ __html: platform.description || "Henüz detaylı açıklama eklenmedi." }}
                        />

                        {/* Pros & Cons Section */}
                        {(platform.pros || platform.cons) && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 pt-12 border-t border-white/[0.05]">
                                {platform.pros && (
                                    <div className="space-y-6">
                                        <h3 className="text-[10px] font-bold text-emerald-400 tracking-[0.3em] flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            Avantajlar
                                        </h3>
                                        <ul className="space-y-4">
                                            {platform.pros.split(/[\n,]+/).map(item => item.trim()).filter(Boolean).map((pro, idx) => (
                                                <li key={idx} className="flex items-start gap-3 group">
                                                    <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500/20 transition-colors">
                                                        <Shield size={10} className="text-emerald-500" />
                                                    </div>
                                                    <span className="text-slate-400 text-sm font-light leading-relaxed">{pro}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                {platform.cons && (
                                    <div className="space-y-6">
                                        <h3 className="text-[10px] font-bold text-red-400 tracking-[0.3em] flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                            Dezavantajlar
                                        </h3>
                                        <ul className="space-y-4">
                                            {platform.cons.split(/[\n,]+/).map(item => item.trim()).filter(Boolean).map((con, idx) => (
                                                <li key={idx} className="flex items-start gap-3 group">
                                                    <div className="w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-red-500/20 transition-colors">
                                                        <X size={10} className="text-red-500" />
                                                    </div>
                                                    <span className="text-slate-400 text-sm font-light leading-relaxed">{con}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}

                        {tags.length > 0 && (
                            <div className="mt-16 pt-10 border-t border-white/[0.05] flex flex-wrap gap-3">
                                {tags.map(tag => (
                                    <span key={tag} className="text-[10px] font-bold text-slate-400 tracking-widest bg-white/5 border border-white/5 px-4 py-2 rounded-xl">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </section>

                </div>

                {/* Right Sidebar (Sticky) */}
                <aside className="lg:col-span-4 space-y-8">
                    <div className="sticky top-24 space-y-8">
                        {/* Quick Stats */}
                        <div className="glass-heavy rounded-[32px] border border-white/10 p-8 space-y-8 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

                            <h3 className="text-[10px] font-bold text-white/50 tracking-[0.4em] flex items-center gap-2">
                                <Shield size={14} className="text-indigo-500" />
                                Güvence ve Teknik Veriler
                            </h3>

                            <div className="space-y-4">
                                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] group hover:bg-white/[0.05] transition-all">
                                    <div className="flex items-baseline justify-between mb-2">
                                        <span className="text-[10px] font-bold text-slate-500 tracking-widest">Güvenlik Skoru</span>
                                        <span className="text-2xl font-display font-bold text-indigo-400 shimmer-text">{platform.securityScore || "9.8/10"}</span>
                                    </div>
                                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "98%" }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                                    <span className="text-[10px] font-bold text-slate-500 tracking-widest">Ödeme Hızı</span>
                                    <span className="text-sm font-bold text-white tracking-widest">{platform.paymentSpeed || "1-15 Dakika"}</span>
                                </div>
                                <div className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                                    <span className="text-[10px] font-bold text-slate-500 tracking-widest">Resmi Lisans</span>
                                    <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">{platform.license || "Curacao"}</span>
                                </div>
                            </div>

                            <a
                                href={platform.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold transition-all border border-white/10 flex items-center justify-center gap-2 text-[10px] tracking-widest"
                            >
                                Şimdi Katıl
                                <ChevronRight size={14} />
                            </a>
                        </div>

                    </div>
                </aside>
            </div>
            <Footer />
        </div>
    );
}
