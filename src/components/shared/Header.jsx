'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import useAuthStore from '@/store/authStore';
import { LogOut, User, Briefcase, Zap } from 'lucide-react';

export default function Header() {
  const { isAuthenticated, user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 bg-black/30 backdrop-blur-xl border-b border-slate-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5 }} className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <Zap className="h-7 w-7 text-cyan-400 group-hover:animate-pulse-slow"/>
            <span className="text-2xl font-bold text-slate-100 tracking-tighter">TaxiApp</span>
          </Link>
          <div className="flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link href="/trips" className="font-semibold text-slate-300 hover:text-cyan-400 transition-colors">Поездки</Link>
                <Link href="/bookings" className="font-semibold text-slate-300 hover:text-cyan-400 transition-colors">Бронирования</Link>
                <Link href="/profile" className="flex items-center gap-2 font-semibold text-slate-300 hover:text-cyan-400 transition-colors"><User size={18} />{user?.username}</Link>
                <button onClick={logout} className="font-semibold text-slate-300 hover:text-fuchsia-500 flex items-center gap-2 transition-colors"><LogOut size={18}/>Выйти</button>
              </>
            ) : (
              <>
                <Link href="/login" className="font-semibold text-slate-300 hover:text-cyan-400 transition-colors">Войти</Link>
                <Link href="/register" className="font-semibold px-4 py-2 text-slate-900 bg-cyan-400 rounded-md hover:bg-cyan-300 transition-colors">Регистрация</Link>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </header>
  );
}