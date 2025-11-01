'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader, X, User, FileText } from 'lucide-react';
import useProfileStore from '@/store/profileStore';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function ProfileEditModal({ isOpen, onClose }) {
  const { profile, updateProfile } = useProfileStore();
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    if (isOpen && profile) {
      setName(profile.name);
      setBio(profile.bio || '');
    }
  }, [isOpen, profile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setIsLoading(true);
    try {
      await updateProfile(profile.id, { name, bio });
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
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="w-full max-w-lg bg-slate-900/80 border border-slate-800 rounded-2xl p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-cyan-400"><X /></button>
            <h2 className="text-2xl font-bold text-slate-100 mb-6">Редактировать профиль</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input id="name" type="text" placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} icon={User} />
              <textarea
                id="bio"
                placeholder="Bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full h-32 bg-slate-900 text-slate-200 placeholder-slate-500 border-2 border-slate-700 rounded-lg focus:bg-slate-800 focus:border-cyan-400 transition-colors duration-200 outline-none p-4 resize-none"
              />
              {error && <p className="text-red-400 text-sm animate-pulse text-center">{error}</p>}
              <div className="pt-4">
                <Button type="submit" disabled={isLoading}>{isLoading ? <Loader className="animate-spin" /> : 'Сохранить'}</Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}