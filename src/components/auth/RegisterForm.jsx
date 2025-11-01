'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, User, Lock, Loader, ArrowRight } from 'lucide-react';
import useAuthStore from '@/store/authStore';
import Link from 'next/link';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function RegisterForm() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const register = useAuthStore((state) => state.register);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setIsLoading(true);
    try {
      await register({ username, email, password });
      router.push('/auth-pending');
    } catch (err) {
      setError(err.message || 'Ошибка');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md space-y-8 bg-slate-900/60 backdrop-blur-2xl border border-slate-800 p-8 md:p-12 rounded-2xl shadow-2xl shadow-black/50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-100 tracking-tight">Регистрация</h1>
        <p className="text-slate-400 mt-2">Стань частью ночного города.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input id="username" type="text" placeholder="Имя" value={username} onChange={(e) => setUsername(e.target.value)} icon={User} />
        <Input id="email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} icon={Mail} />
        <Input id="password" type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} icon={Lock} />
        {error && <p className="text-red-400 text-sm text-center animate-pulse">{error}</p>}
        <div className="pt-2">
          <Button type="submit" disabled={isLoading}>{isLoading ? <Loader className="animate-spin" /> : <>Создать аккаунт<ArrowRight/></>}</Button>
        </div>
      </form>
      <p className="text-center text-sm text-slate-500">
        Уже в потоке?{' '}
        <Link href="/login" className="font-semibold text-cyan-400 hover:underline">Войти.</Link>
      </p>
    </motion.div>
  );
}