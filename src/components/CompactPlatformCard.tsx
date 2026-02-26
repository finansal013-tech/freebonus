import { Star, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import React from 'react';

interface Platform {
  id: number;
  name: string;
  bonus: string;
  rating: number;
  logo?: string;
  isNew?: number;
  slug?: string;
}

export default function CompactPlatformCard({ platform }: { platform: Platform }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link to={`/company/${platform.slug || platform.id}`}>
        <div className="glass-card hover-glow rounded-3xl p-6 border border-white/[0.08] transition-all duration-500 bg-white/[0.02]">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center font-bold text-indigo-400 text-xl group-hover:scale-110 transition-transform duration-500 overflow-hidden">
                {platform.logo ? (
                  <img src={`http://localhost:3001${platform.logo}`} alt={platform.name} className="w-full h-full object-cover" />
                ) : (
                  platform.name[0]
                )}
              </div>
              <div>
                <h3 className="text-lg font-display font-medium text-white group-hover:text-indigo-400 transition-colors">
                  {platform.name}
                </h3>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={i < platform.rating ? "fill-amber-400 text-amber-400" : "text-slate-700"}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-500 transition-all duration-500">
              <ArrowUpRight size={18} className="text-white" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] group-hover:bg-indigo-600/5 transition-colors">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">ÖZEL TEKLİF</p>
              <p className="text-sm font-medium text-white line-clamp-1">{platform.bonus}</p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full">
                GÜNCEL BONUS
              </span>
              <span className="text-xs text-slate-500 font-light italic">
                İncelemeyi Oku
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
