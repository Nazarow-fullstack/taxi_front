'use client';

export default function Button({ type = 'submit', disabled, children, onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="relative w-full h-12 px-6 font-semibold text-cyan-300 bg-slate-900/50 border-2 border-cyan-400 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:bg-cyan-400 hover:text-slate-900 hover:shadow-[0_0_25px_rgba(6,182,212,0.8)] focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {children}
    </button>
  );
}