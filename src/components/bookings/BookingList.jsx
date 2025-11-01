'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import BookingItem from './BookingItem';

export default function BookingList({ bookings }) {
  if (!bookings || bookings.length === 0) {
    return (
      <div className="text-center text-slate-500 mt-20 flex flex-col items-center gap-4">
        <Briefcase size={64} className="animate-pulse-slow"/>
        <h2 className="text-2xl font-bold">Бронирований пока нет</h2>
        <p>Найди поездку своей мечты в ночном городе.</p>
      </div>
    );
  }
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-8"
    >
      <ul className="divide-y divide-slate-800">
        {bookings.map((booking) => <BookingItem key={booking.id} booking={booking} />)}
      </ul>
    </motion.div>
  );
}