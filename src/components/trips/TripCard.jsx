'use client';

import { motion } from 'framer-motion';
import { Edit, Trash2, MapPin, Users, DollarSign, Calendar, Briefcase, ArrowRight, Car } from 'lucide-react';
import useTripStore from '@/store/tripStore';
import useAuthStore from '@/store/authStore';
import Button from '../ui/Button';

export default function TripCard({ trip, onEdit, onBook, onViewDetails }) {
  const { deleteTrip } = useTripStore();
  const { user } = useAuthStore();
  
  const isDriver = user?.id === trip.driver_id;
  const canBook = !isDriver && user?.role === 'user' && trip.seats > 0;

  const handleDelete = (e) => { e.stopPropagation(); if (confirm(`Удалить поездку "${trip.title}"?`)) { deleteTrip(trip.id) } };
  const handleEdit = (e) => { e.stopPropagation(); onEdit(trip) };
  const handleBook = (e) => { e.stopPropagation(); onBook(trip) };

  const cardVariants = { hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } };

  return (
    <motion.div
      variants={cardVariants}
      onClick={() => onViewDetails(trip)}
      className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl flex flex-col justify-between group cursor-pointer transition-all duration-300 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10"
    >
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-4">
            <Car size={32} className="text-slate-500 group-hover:text-cyan-400 transition-colors duration-300 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-bold text-slate-100 pr-4">{trip.title}</h3>
              <div className="flex items-center gap-2 text-slate-400 mt-1 text-sm">
                <MapPin size={14}/> <span>{trip.from_where}</span> <ArrowRight size={14}/> <span>{trip.to_where}</span>
              </div>
            </div>
          </div>
          {isDriver && (
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={handleEdit} className="p-2 text-slate-400 hover:text-cyan-400"><Edit size={16} /></button>
              <button onClick={handleDelete} className="p-2 text-slate-400 hover:text-red-400"><Trash2 size={16} /></button>
            </div>
          )}
        </div>
        <p className="text-sm text-slate-500 mt-4 pl-12">{trip.desc}</p>
      </div>
      <div className="bg-slate-900/50 px-6 py-4 border-t border-slate-800 space-y-4">
        <div className="flex justify-between items-center text-sm font-semibold">
          <div className="flex items-center gap-2 text-slate-300"><Users size={16}/><span>{trip.seats} мест</span></div>
          <div className="flex items-center gap-2 text-green-400"><DollarSign size={16}/><span>{trip.price} $</span></div>
          <div className="flex items-center gap-2 text-slate-300"><Calendar size={16}/><span>{new Date(trip.date).toLocaleDateString()}</span></div>
        </div>
        {canBook && <Button onClick={handleBook} type="button"><Briefcase size={18}/>Забронировать</Button>}
      </div>
    </motion.div>
  );
}