'use client';

import { useState } from 'react';
import { Star, Loader } from 'lucide-react';
import useReviewStore from '@/store/reviewStore';
import Button from '../ui/Button';

export default function ReviewForm({ tripId }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feed_back, setFeedBack] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { createReview } = useReviewStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating || !feed_back.trim()) return;
    setIsLoading(true);
    try {
      await createReview({ trip_id: tripId, rating: rating.toString(), feed_back });
      setRating(0);
      setFeedBack('');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => {
            const ratingValue = i + 1;
            return (
              <Star
                key={i}
                size={22}
                className={`cursor-pointer transition-colors ${ratingValue <= (hoverRating || rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`}
                onClick={() => setRating(ratingValue)}
                onMouseEnter={() => setHoverRating(ratingValue)}
                onMouseLeave={() => setHoverRating(0)}
              />
            );
          })}
        </div>
        <textarea
          value={feed_back}
          onChange={(e) => setFeedBack(e.target.value)}
          placeholder="Напишите ваш отзыв..."
          className="w-full h-24 bg-slate-100/80 text-slate-900 border-2 border-slate-200 rounded-lg p-3 outline-none focus:bg-white focus:border-amber-400 resize-none"
        />
      </div>
      <div className="w-48"><Button type="submit" disabled={isLoading}>{isLoading ? <Loader className="animate-spin"/> : 'Отправить'}</Button></div>
    </form>
  );
}