'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader, X, Car, FileText, MapPin, Users, DollarSign } from 'lucide-react';
import useTripStore from '@/store/tripStore';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function TripModal({ isOpen, onClose, trip }) {
  const [formData, setFormData] = useState({ title: '', desc: '', from_where: '', to_where: '', seats: 4, price: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { createTrip, updateTrip } = useTripStore();
  const isEditing = !!trip;

  useEffect(() => {
    if (isOpen) {
      if (isEditing) { setFormData(trip) } else { setFormData({ title: '', desc: '', from_where: '', to_where: '', seats: 4, price: '' }) }
      setError('');
    }
  }, [isOpen, trip, isEditing]);
  
  const handleChange = (e) => setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setIsLoading(true);
    try {
      if (isEditing) { await updateTrip(trip.id, formData) } else { await createTrip(formData) }
      onClose();
    } catch (err) {
      setError(err.message || "Ошибка");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md" onClick={onClose}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="w-full max-w-2xl bg-slate-900/80 border border-slate-800 rounded-2xl p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-cyan-400"><X /></button>
            <h2 className="text-2xl font-bold text-slate-100 mb-6">{isEditing ? 'Редактировать поездку' : 'Новая поездка'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input id="title" type="text" placeholder="Заголовок" value={formData.title} onChange={handleChange} icon={Car} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input id="from_where" type="text" placeholder="Откуда" value={formData.from_where} onChange={handleChange} icon={MapPin} />
                <Input id="to_where" type="text" placeholder="Куда" value={formData.to_where} onChange={handleChange} icon={MapPin} />
              </div>
              <textarea id="desc" placeholder="Описание" value={formData.desc} onChange={handleChange} className="w-full h-24 bg-slate-900 text-slate-200 border-2 border-slate-700 rounded-lg p-4 focus:bg-slate-800 focus:border-cyan-400 outline-none resize-none"/>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input id="seats" type="number" placeholder="Места" value={formData.seats} onChange={handleChange} icon={Users} />
                <Input id="price" type="number" placeholder="Цена ($)" value={formData.price} onChange={handleChange} icon={DollarSign} />
              </div>
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
              <div className="pt-4"><Button type="submit" disabled={isLoading}>{isLoading ? <Loader className="animate-spin" /> : (isEditing ? 'Сохранить' : 'Создать')}</Button></div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}