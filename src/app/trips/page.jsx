'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, AlertTriangle, Car } from 'lucide-react';
import PrivateRoute from '@/components/shared/PrivateRoute';
import useAuthStore from '@/store/authStore';
import useTripStore from '@/store/tripStore';
import Button from '@/components/ui/Button';
import TripList from '@/components/trips/TripList';
import TripModal from '@/components/trips/TripModal';
import TripDetailModal from '@/components/trips/TripDetailModal';
import TripsSkeleton from '@/components/trips/TripsSkeleton';
import BookingModal from '@/components/bookings/BookingModal';

export default function TripsPage() {
  const [isTripModalOpen, setIsTripModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);

  const { user } = useAuthStore();
  const { isLoading, error, fetchTrips } = useTripStore();

  useEffect(() => { fetchTrips() }, [fetchTrips]);

  const openEditModal = (trip) => { setSelectedTrip(trip); setIsTripModalOpen(true) };
  const openCreateModal = () => { setSelectedTrip(null); setIsTripModalOpen(true) };
  const openBookingModal = (trip) => { setSelectedTrip(trip); setIsBookingModalOpen(true) };
  const openDetailModal = (trip) => { setSelectedTrip(trip); setIsDetailModalOpen(true) };

  const closeModals = () => {
    setIsTripModalOpen(false);
    setIsBookingModalOpen(false);
    setIsDetailModalOpen(false);
  }

  const renderContent = () => {
    if (isLoading) return <TripsSkeleton />;
    if (error) return <div className="text-center text-red-400 mt-20"><AlertTriangle size={48} className="mx-auto"/><p>Ошибка: {error}</p></div>;
    return <TripList onEdit={openEditModal} onBook={openBookingModal} onViewDetails={openDetailModal} />;
  }

  return (
    <PrivateRoute>
      <div className="h-full container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex justify-between items-center mb-10">
            <h1 className="text-4xl font-bold tracking-tight text-slate-100 flex items-center gap-3">
              <Car className="text-cyan-400"/>Доступные Поездки
            </h1>
            {user?.role === 'taxi' && (
              <div className="w-52">
                 <Button onClick={openCreateModal} type="button"><Plus size={18} />Новая поездка</Button>
              </div>
            )}
          </div>
          {renderContent()}
        </motion.div>
        <TripModal isOpen={isTripModalOpen} onClose={closeModals} trip={selectedTrip} />
        <BookingModal isOpen={isBookingModalOpen} onClose={closeModals} trip={selectedTrip} />
        <TripDetailModal isOpen={isDetailModalOpen} onClose={closeModals} trip={selectedTrip} />
      </div>
    </PrivateRoute>
  );
}