'use client';

import { motion } from 'framer-motion';
import { MapPin, Users, Trash2 } from 'lucide-react';
import useBookingStore from '@/store/bookingStore';

const statusMap = {
  active: { text: 'Активно', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  unactive: { text: 'Неактивно', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' },
};

export default function BookingItem({ booking }) {
  const { deleteBooking } = useBookingStore();

  const handleCancel = () => {
    if (confirm('Отменить это бронирование?')) {
      deleteBooking(booking.id);
    }
  }

  const variants = { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } };
  const statusStyle = statusMap[booking.is_active] || { text: booking.is_active, color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' };

  if (!booking.trip) return null;

  return (
    <motion.li variants={variants} className="py-5 flex justify-between items-center group">
      <div>
        <h3 className="text-lg font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">{booking.trip.title}</h3>
        <div className="flex items-center gap-4 text-sm text-slate-400 mt-1">
          <span className="flex items-center gap-1.5"><MapPin size={14}/>{booking.trip.from_where} → {booking.trip.to_where}</span>
          <span className="flex items-center gap-1.5"><Users size={14}/>{booking.book_seats} мест</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${statusStyle.color}`}>
          {statusStyle.text}
        </span>
        <button onClick={handleCancel} className="p-2 text-slate-500 hover:text-fuchsia-500 rounded-full hover:bg-fuchsia-500/10 transition-colors opacity-0 group-hover:opacity-100">
          <Trash2 size={16}/>
        </button>
      </div>
    </motion.li>
  );
}