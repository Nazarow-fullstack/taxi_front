'use client';

import { motion } from 'framer-motion';
import useTripStore from '@/store/tripStore';
import TripCard from './TripCard';
import { Car } from 'lucide-react';

export default function TripList({ onEdit, onBook, onViewDetails }) {
  const trips = useTripStore((state) => state.trips);

  if (!trips || trips.length === 0) {
    return (
      <div className="text-center text-slate-500 mt-20 flex flex-col items-center gap-4">
        <Car size={64} className="animate-pulse-slow"/>
        <h2 className="text-2xl font-bold">Поездок пока нет</h2>
        <p>Ночной город ждет своих водителей.</p>
      </div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      initial="hidden" animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
    >
      {trips.map((trip) => <TripCard key={trip.id} trip={trip} onEdit={onEdit} onBook={onBook} onViewDetails={onViewDetails} />)}
    </motion.div>
  );
}