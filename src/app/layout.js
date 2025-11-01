import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/shared/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'TaxiApp | Neon Noir',
  description: 'Your ride into the night',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={`${inter.className} bg-[#0a0a14] text-slate-200 flex flex-col h-screen overflow-hidden`}>
        <div className="fixed inset-0 -z-10 h-full w-full bg-[#0a0a14] bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="fixed inset-0 -z-10 animate-aurora bg-[radial-gradient(ellipse_at_100%_0%,rgba(107,33,168,0.3)_0%,rgba(0,0,0,0)_50%),radial-gradient(ellipse_at_0%_100%,rgba(22,163,74,0.3)_0%,rgba(0,0,0,0)_50%)]"></div>
        <Header />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </body>
    </html>
  );
}