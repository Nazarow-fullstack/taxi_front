'use client';

const SkeletonCard = () => (
  <div className="bg-slate-900/60 border border-slate-800 rounded-2xl animate-pulse">
    <div className="p-6">
      <div className="h-6 w-3/4 bg-slate-800 rounded mb-3"></div>
      <div className="h-4 w-1/2 bg-slate-800 rounded mb-6"></div>
      <div className="h-4 w-full bg-slate-800 rounded"></div>
      <div className="h-4 w-5/6 bg-slate-800 rounded mt-1"></div>
    </div>
    <div className="bg-slate-900/50 px-6 py-4 border-t border-slate-800 flex justify-between items-center">
      <div className="h-5 w-1/4 bg-slate-800 rounded"></div>
      <div className="h-5 w-1/4 bg-slate-800 rounded"></div>
      <div className="h-5 w-1/4 bg-slate-800 rounded"></div>
    </div>
  </div>
);

export default function TripsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <SkeletonCard /><SkeletonCard /><SkeletonCard />
      <SkeletonCard /><SkeletonCard /><SkeletonCard />
    </div>
  );
}