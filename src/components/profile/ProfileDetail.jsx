'use client';

import { User, Mail, Edit } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfileDetail({ profile, onEdit }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1 }}
      className="bg-slate-900/60 backdrop-blur-2xl border border-slate-800 rounded-2xl p-8 h-full"
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center ring-2 ring-cyan-400/50">
            <User size={36} className="text-cyan-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-100">{profile.name}</h1>
            <p className="text-sm text-slate-400 flex items-center gap-2 mt-1"><Mail size={14} />{profile.email}</p>
          </div>
        </div>
        <button onClick={onEdit} className="p-2 text-slate-400 hover:text-cyan-400 rounded-full hover:bg-slate-800 transition-colors">
          <Edit size={18} />
        </button>
      </div>
      <div className="mt-8 border-t border-slate-800 pt-6">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">BIO</h2>
        <p className="text-slate-300 mt-2 italic">{profile.bio || 'Информация отсутствует.'}</p>
      </div>
    </motion.div>
  );
}