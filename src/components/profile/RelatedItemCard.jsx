'use client';

import { motion } from 'framer-motion';
import { MapPin, Briefcase, Car } from 'lucide-react';

const statusMap = {
  active: { text: 'Активно', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  unactive: { text: 'Неактивно', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' },
  available: { text: 'Доступна', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
  unavailable: { text: 'Недоступна', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
};

export default function RelatedItemCard({ item, type }) {
  let itemTitle = '';
  let itemStatus = '';
  const Icon = type === 'booking' ? Briefcase : Car;

  if (type === 'booking') {
    itemTitle = `Поездка до ${item.trip?.to_where || '...'}`;
    itemStatus = item.is_active;
  } else {
    itemTitle = item.title || `Поездка до ${item.to_where}`;
    itemStatus = item.available;
  }

  const statusStyle = statusMap[itemStatus] || { text: itemStatus, color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' };
  const cardVariants = { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } };

  return (
    <motion.li variants={cardVariants} className="bg-slate-800/50 border border-slate-700/80 rounded-lg p-4 flex justify-between items-center hover:bg-slate-800/80 hover:border-cyan-400/50 transition-colors group">
      <div className="flex items-center gap-4">
        <Icon className="text-slate-500 group-hover:text-cyan-400 transition-colors flex-shrink-0" size={24} />
        <div>
          <p className="font-semibold text-slate-200">{itemTitle}</p>
          <p className="text-sm text-slate-400 flex items-center gap-1.5 mt-1"><MapPin size={14}/> {item.trip?.from_where || item.from_where}</p>
        </div>
      </div>
      <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${statusStyle.color}`}>
        {statusStyle.text}
      </span>
    </motion.li>
  );
}