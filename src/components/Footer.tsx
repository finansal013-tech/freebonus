import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
    const [settings, setSettings] = useState<any>({});

    useEffect(() => {
        fetch("http://localhost:3001/api/settings")
            .then(res => res.json())
            .then(data => setSettings(data))
            .catch(err => console.error("Settings fetch error:", err));
    }, []);

    const footerLogo = settings.footerLogoUrl || settings.logoUrl;
  const brandTitle = settings.siteTitle || "NEXUS";

    return (
        <footer className="w-full py-20 bg-black/40 border-t border-white/[0.05] mt-20">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
                    <div className="space-y-6 max-w-xs text-center md:text-left mx-auto md:mx-0">
                        <div className="flex items-center gap-2 justify-center md:justify-start">
                            {footerLogo ? (
                                <div className="h-10 flex items-center">
                                    <img
                                        src={`http://localhost:3001${footerLogo}`}
                                        alt={brandTitle}
                                        className="h-10 w-auto object-contain"
                                    />
                                </div>
                            ) : (
                                <>
                                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center overflow-hidden">
                                        <span className="text-white font-bold text-sm">
                                            {brandTitle?.charAt(0) || "N"}
                                        </span>
                                    </div>
                                    <span className="text-xl font-semibold text-white tracking-tight footer-text">
                                        {brandTitle}
                                    </span>
                                </>
                            )}
                        </div>
                        <p className="text-xs text-slate-600 font-light leading-relaxed">
                            NEXUS, 2024 yılından bu yana güvenilir casino rehberliği ve güncel bonus bilgilendirmesi sağlamaktadır. Profesyonel ekibimiz tarafından tüm siteler onaylanmıştır.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-12 w-full md:w-auto text-center md:text-left">
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-bold text-white tracking-[0.3em]">Hızlı Erişim</h4>
                            <ul className="space-y-2 text-[10px] text-slate-600 font-bold tracking-widest">
                                <li><Link to="/" className="hover:text-indigo-400 transition-colors">Ana Sayfa</Link></li>
                                <li><Link to="/blog" className="hover:text-indigo-400 transition-colors">Blog & Haberler</Link></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Favoriler</a></li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-bold text-white tracking-[0.3em]">Kurumsal</h4>
                            <ul className="space-y-2 text-[10px] text-slate-600 font-bold tracking-widest">
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Hakkımızda</a></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Gizlilik Politikası</a></li>
                                <li><a href="#" className="hover:text-indigo-400 transition-colors">Şartlar</a></li>
                            </ul>
                        </div>
                        <div className="space-y-4 hidden md:block">
                            <h4 className="text-[10px] font-bold text-white tracking-[0.3em]">Sosyal Medya</h4>
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer">
                                    <span className="text-xs font-bold text-slate-400">Tw</span>
                                </div>
                                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer">
                                    <span className="text-xs font-bold text-slate-400">Tg</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/[0.03] flex flex-col md:flex-row justify-between items-center gap-4 sm:text-center">
                    <p className="text-xs text-slate-600 font-light tracking-wide">© 2024 NEXUS Global Network. Tüm Hakları Saklıdır.</p>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                        <span className="text-xs text-slate-600 font-light tracking-wide">Sistem Durumu: Aktif</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
