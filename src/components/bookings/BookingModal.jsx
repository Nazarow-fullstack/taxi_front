'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader, X, Users } from 'lucide-react';
import useBookingStore from '@/store/bookingStore';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function BookingModal({ isOpen, onClose, trip }) {
  const [seats, setSeats] = useState(1);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { createBooking } = useBookingStore();
  
  useEffect(() => {
    if (isOpen) { setSeats(1); setError(''); }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setIsLoading(true);
    try {
      await createBooking({ trip_id: trip.id, book_seats: parseInt(seats) });
      onClose();
    } catch (err) {
      setError(err.message || "Ошибка бронирования");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && trip && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md" onClick={onClose}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="w-full max-w-lg bg-slate-900/80 border border-slate-800 rounded-2xl p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-cyan-400"><X /></button>
            <h2 className="text-2xl font-bold text-slate-100 mb-2">Бронирование</h2>
            <p className="text-cyan-400 mb-6">{trip.title}</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="seats" className="text-sm font-semibold text-slate-400 mb-2 block">
                  Количество мест (доступно: <span className="text-cyan-400">{trip.seats}</span>)
                </label>
                <Input id="seats" type="number" min="1" max={trip.seats} placeholder="Кол-во мест" value={seats} onChange={(e) => setSeats(e.target.value)} icon={Users} />
              </div>
              {error && <p className="text-red-400 text-sm animate-pulse text-center">{error}</p>}
              <div className="pt-4">
                <Button type="submit" disabled={isLoading}>{isLoading ? <Loader className="animate-spin" /> : 'Подтвердить бронь'}</Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}