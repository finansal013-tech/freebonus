import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ModernHeader } from "../components/ModernHeader";
import { SEO } from "../components/SEOManager";
import Footer from "../components/Footer";
import { Calendar, ArrowRight } from "lucide-react";

interface Blog {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    image: string;
    createdAt: string;
}

export default function BlogListPage() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:3001/api/blogs")
            .then(res => res.json())
            .then(data => {
                setBlogs(data);
                setLoading(false);
            });
    }, []);

    return (
        <div className="min-h-screen bg-casino-bg pb-20 selection:bg-indigo-500 selection:text-white">
            <SEO pageType="blogList" />
            <ModernHeader />

            <main className="max-w-6xl mx-auto px-6 pt-12">
                <header className="mb-16">
                    <div className="text-indigo-400 text-[10px] font-bold uppercase tracking-[0.4em] mb-4">Nexus Journal</div>
                    <h1 className="text-5xl font-display font-light text-white mb-4">Bilgi <span className="font-medium text-indigo-500">Güçtür.</span></h1>
                    <p className="text-slate-500 max-w-2xl font-light">En güncel stratejiler, sektör haberleri ve profesyonel oyun rehberleri ile kazanma şansınızı artırın.</p>
                </header>

                {loading ? (
                    <div className="h-64 flex items-center justify-center text-slate-500 font-display italic">Yazılar yükleniyor...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((b, i) => (
                            <motion.article
                                key={b.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-thin rounded-3xl border border-white/[0.05] overflow-hidden group hover:border-white/10 transition-all flex flex-col h-full"
                            >
                                <Link to={`/blog/${b.slug}`} className="block h-56 overflow-hidden relative bg-black/40">
                                    <div className="absolute inset-0 bg-indigo-600/20 mix-blend-overlay group-hover:opacity-0 transition-opacity z-10" />
                                    {b.image ? (
                                        <img src={`http://localhost:3001${b.image}`} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60" />
                                    ) : (
                                        <img src='https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?q=80&w=2000' alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60" />
                                    )}
                                </Link>
                                <div className="p-8 flex flex-col flex-1">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
                                        <Calendar size={12} className="text-indigo-500" />
                                        {new Date(b.createdAt).toLocaleDateString('tr-TR')}
                                    </div>
                                    <h2 className="text-xl font-display font-semibold text-white mb-4 leading-snug group-hover:text-indigo-400 transition-colors">
                                        <Link to={`/blog/${b.slug}`}>{b.title}</Link>
                                    </h2>
                                    <p className="text-sm text-slate-500 font-light line-clamp-3 mb-8 leading-relaxed">
                                        {b.excerpt}
                                    </p>
                                    <div className="mt-auto">
                                        <Link
                                            to={`/blog/${b.slug}`}
                                            className="inline-flex items-center gap-2 text-[10px] font-bold text-white uppercase tracking-widest hover:text-indigo-400 transition-colors"
                                        >
                                            Daha Fazla Oku
                                            <ArrowRight size={14} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
