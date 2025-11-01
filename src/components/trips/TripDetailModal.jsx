'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, MessageSquare } from 'lucide-react';
import useReviewStore from '@/store/reviewStore';
import ReviewList from '../reviews/ReviewList';
import ReviewForm from '../reviews/ReviewForm';

export default function TripDetailModal({ isOpen, onClose, trip }) {
  const { fetchReviews } = useReviewStore();
  
  useEffect(() => {
    if (isOpen && trip) { fetchReviews(trip.id) }
  }, [isOpen, trip, fetchReviews]);

  return (
    <AnimatePresence>
      {isOpen && trip && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="w-full max-w-3xl h-[85vh] bg-white rounded-2xl p-8 relative flex flex-col" onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800"><X /></button>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">{trip.title}</h2>
            <div className="flex items-center gap-6 text-md text-slate-500 mb-4 border-b border-slate-200 pb-4"><MapPin size={16}/><span>{trip.from_where} → {trip.to_where}</span></div>
            <p className="text-slate-600 mb-6 flex-shrink-0">{trip.desc}</p>
            <div className="flex-grow overflow-y-auto pr-2 -mr-2">
              <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2"><MessageSquare size={20}/>Отзывы</h3>
              <ReviewList />
            </div>
            <div className="mt-4 flex-shrink-0 border-t border-slate-200 pt-4"><ReviewForm tripId={trip.id} /></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}