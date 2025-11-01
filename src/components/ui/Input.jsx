'use client';
export default function Input({ id, type, placeholder, value, onChange, icon: Icon }) {
return (
<div className="relative w-full group">
<div className="absolute -inset-0.5 bg-gradient-to-r from-fuchsia-600 to-cyan-400 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 animate-pulse-slow"></div>
<div className="relative w-full h-12 flex items-center bg-slate-900 rounded-lg">
{Icon && <span className="absolute left-3.5 text-slate-400 group-focus-within:text-cyan-400 transition-colors"><Icon size={20} /></span>}
<input
id={id}
type={type}
placeholder={placeholder}
value={value}
onChange={onChange}
required
autoComplete={id}
className="w-full h-full bg-transparent text-slate-200 placeholder-slate-500 outline-none pl-11 pr-4"
/>
</div>
</div>
);
}
