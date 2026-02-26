import { motion } from "motion/react";
import { TrendingUp, Users, Eye, Target } from "lucide-react";

export default function AdminDashboard() {
    const stats = [
        { label: "Toplam Ziyaret", value: "12,842", trend: "+12%", icon: <Eye className="text-blue-500" />, color: "blue" },
        { label: "Aktif Kullanıcı", value: "2,481", trend: "+5%", icon: <Users className="text-emerald-500" />, color: "emerald" },
        { label: "Bonus Tıklama", value: "4,120", trend: "+18%", icon: <Target className="text-amber-500" />, color: "amber" },
        { label: "Yeni Kayıt", value: "118", trend: "+24%", icon: <TrendingUp className="text-indigo-500" />, color: "indigo" },
    ];

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-thin rounded-2xl p-6 border border-white/[0.05] hover:border-white/10 transition-all"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2 bg-white/[0.03] rounded-lg border border-white/[0.05]">
                                {stat.icon}
                            </div>
                            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                                {stat.trend}
                            </span>
                        </div>
                        <div className="text-2xl font-display font-semibold text-white mb-1">
                            {stat.value}
                        </div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider font-medium">
                            {stat.label}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-thin rounded-2xl p-8 border border-white/[0.05]">
                    <h3 className="text-lg font-display font-medium text-white mb-6">Performans Analizi</h3>
                    <div className="h-64 flex items-end justify-between gap-2 px-4">
                        {/* Simple Mock Chart Bar Visualization */}
                        {[40, 70, 45, 90, 65, 80, 50, 85, 40, 75, 55, 95].map((h, i) => (
                            <div key={i} className="flex-1 group relative">
                                <div
                                    className="w-full bg-indigo-600/20 group-hover:bg-indigo-600/40 border-t border-indigo-500 transition-all cursor-pointer rounded-t-sm"
                                    style={{ height: `${h}%` }}
                                />
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-indigo-900 text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {h}%
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 px-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                        <span>Oca</span>
                        <span>Şub</span>
                        <span>Mar</span>
                        <span>Nis</span>
                        <span>May</span>
                        <span>Haz</span>
                        <span>Tem</span>
                        <span>Ağu</span>
                        <span>Eyl</span>
                        <span>Eki</span>
                        <span>Kas</span>
                        <span>Ara</span>
                    </div>
                </div>

                <div className="glass-thin rounded-2xl p-8 border border-white/[0.05]">
                    <h3 className="text-lg font-display font-medium text-white mb-6">Son İşlemler</h3>
                    <div className="space-y-6">
                        {[
                            { user: "Platform 12", action: "Bonus Güncellendi", time: "2dk önce" },
                            { user: "Admin", action: "Yeni Platform Eklendi", time: "15dk önce" },
                            { user: "Platform 5", action: "Site Yayına Alındı", time: "1sa önce" },
                            { user: "Editor", action: "Görsel Değiştirildi", time: "3sa önce" },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-[10px] font-bold text-indigo-400">
                                    {item.user[0]}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium text-white truncate">{item.user}</div>
                                    <div className="text-[10px] text-slate-500">{item.action}</div>
                                </div>
                                <div className="text-[10px] text-slate-600 font-medium">{item.time}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
