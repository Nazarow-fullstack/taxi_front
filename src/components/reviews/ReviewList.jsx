'use client';

import useReviewStore from '@/store/reviewStore';
import { Loader } from 'lucide-react';
import ReviewItem from './ReviewItem';

export default function ReviewList() {
  const { reviews, isLoading, error } = useReviewStore();
  if (isLoading) return <div className="flex justify-center h-24"><Loader className="animate-spin"/></div>;
  if (error) return <p className="text-red-500">Ошибка загрузки отзывов.</p>;
  if (reviews.length === 0) return <p className="text-slate-500 text-sm">Отзывов пока нет.</p>;
  return <div className="space-y-6">{reviews.map(review => <ReviewItem key={review.id} review={review} />)}</div>;
}