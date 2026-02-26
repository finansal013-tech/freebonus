import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ModernHeader } from "../components/ModernHeader";
import { SEO } from "../components/SEOManager";
import Footer from "../components/Footer";
import { Calendar, ArrowLeft, Share2, User } from "lucide-react";

interface Blog {
    id: number;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    image: string;
    seoTitle: string;
    seoDescription: string;
    seoKeywords?: string;
    canonicalUrl?: string;
    ogImage?: string;
    createdAt: string;
}

export default function BlogPostPage() {
    const { slug } = useParams();
    const [blog, setBlog] = useState<Blog | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:3001/api/blogs/${slug}`)
            .then(res => res.json())
            .then(data => {
                setBlog(data);
                setLoading(false);
            });
    }, [slug]);

    if (loading) return <div className="min-h-screen bg-casino-bg flex items-center justify-center text-white">Yükleniyor...</div>;
    if (!blog) return <div className="min-h-screen bg-casino-bg flex items-center justify-center text-white">Yazı bulunamadı.</div>;

    return (
        <div className="min-h-screen bg-casino-bg pb-20 selection:bg-indigo-500 selection:text-white">
            <SEO
                title={blog.seoTitle || blog.title}
                description={blog.seoDescription || blog.excerpt}
                keywords={blog.seoKeywords}
                canonical={blog.canonicalUrl}
                ogImage={blog.ogImage}
            />
            <ModernHeader />

            <article className="max-w-4xl mx-auto px-6 pt-12 w-full">
                <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-slate-500 hover:text-white mb-10 transition-colors text-sm font-medium"
                >
                    <ArrowLeft size={16} />
                    Blog Listesine Dön
                </Link>

                <header className="mb-12">
                    <div className="flex items-center gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6 border-b border-white/[0.05] pb-6">
                        <div className="flex items-center gap-2">
                            <Calendar size={14} className="text-indigo-500" />
                            {new Date(blog.createdAt).toLocaleDateString('tr-TR')}
                        </div>
                        <div className="flex items-center gap-2 border-l border-white/10 pl-6">
                            <User size={14} className="text-indigo-500" />
                            NEXUS EDİTÖR
                        </div>
                    </div>
                    <h1 className="text-5xl font-display font-bold text-white mb-8 leading-tight">{blog.title}</h1>
                    <p className="text-xl text-slate-400 font-light leading-relaxed italic border-l-2 border-indigo-600 pl-6">
                        {blog.excerpt}
                    </p>
                </header>

                {blog.image && (
                    <div className="w-full aspect-video rounded-3xl overflow-hidden mb-12 border border-white/[0.05] shadow-2xl bg-black/40">
                        <img src={`http://localhost:3001${blog.image}`} alt={blog.title} className="w-full h-full object-cover" />
                    </div>
                )}

                <div className="glass-thin rounded-3xl p-10 border border-white/[0.05] leading-loose overflow-hidden w-full">
                    <div className="w-full overflow-x-hidden">
                    <div
                        className="prose prose-invert max-w-full prose-p:text-slate-300 prose-p:font-light prose-headings:font-display prose-headings:text-white prose-a:text-indigo-400 hover:prose-a:text-indigo-300 transition-colors prose-headings:font-bold prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl prose-h4:text-xl prose-p:text-base prose-li:text-base prose-img:rounded-2xl w-full overflow-x-hidden"
                        dangerouslySetInnerHTML={{ __html: blog.content }}
                    />
                    </div>

                    <div className="mt-16 pt-8 border-t border-white/[0.05] flex items-center justify-between">
                        <div className="flex gap-4">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Paylaş:</span>
                            <button className="text-slate-500 hover:text-white transition-colors"><Share2 size={16} /></button>
                        </div>
                        <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                            Son Güncelleme: {new Date(blog.createdAt).toLocaleDateString('tr-TR')}
                        </div>
                    </div>
                </div>
            </article>
            <Footer />
        </div>
    );
}
