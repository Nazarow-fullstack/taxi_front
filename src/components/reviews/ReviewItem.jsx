'use client';

import { Star, User } from 'lucide-react';

export default function ReviewItem({ review }) {
  const rating = parseFloat(review.rating);
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0"><User size={20} className="text-slate-500"/></div>
      <div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-800">{review.user.username || 'Аноним'}</span>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} className={i < rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}/>)}
          </div>
        </div>
        <p className="text-slate-600 mt-1">{review.feed_back}</p>
      </div>
    </div>
  );
}