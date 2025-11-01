'use client';

import { motion } from 'framer-motion';
import RelatedItemCard from './RelatedItemCard';
import { Briefcase, Car } from 'lucide-react';

export default function RelatedItemsList({ title, items, type }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const Icon = type === 'booking' ? Briefcase : Car;

  return (
    <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-800 rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-3">
        <Icon className="text-cyan-400"/>
        {title}
      </h2>
      {items.length > 0 ? (
        <motion.ul variants={containerVariants} initial="hidden" animate="visible" className="space-y-4">
          {items.map(item => <RelatedItemCard key={item.id} item={item} type={type} />)}
        </motion.ul>
      ) : (
        <p className="text-slate-500 text-center py-4">Здесь пока ничего нет.</p>
      )}
    </div>
  );
}