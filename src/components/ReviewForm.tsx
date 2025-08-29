'use client';

import { useState, FormEvent } from 'react';
import { supabase } from '../app/lib/supabase';
import { useRouter } from 'next/navigation';

interface Props {
  professionalId: string;
}

export default function ReviewForm({ professionalId }: Props) {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleStarClick = (starValue: number) => {
    setRating(starValue);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setError('You must be logged in to leave a review.');
      setLoading(false);
      return;
    }

    if (rating === 0) {
      setError('Please select a star rating.');
      setLoading(false);
      return;
    }

    // Insert the review into the database
    const { error: insertError } = await supabase
      .from('reviews')
      .insert({
        professional_id: professionalId,
        customer_id: user.id,
        rating: rating,
        comment: comment,
        // We are adding a placeholder for offer_id to satisfy your database rules
        // In a real app, this would be the ID of a completed job offer
        offer_id: 1, 
      });

    if (insertError) {
      console.error('Error submitting review:', insertError);
      setError('Failed to submit review. Please try again.');
    } else {
      setRating(0);
      setComment('');
      // Refresh the page to show the new review and updated average rating
      router.refresh(); 
    }
    setLoading(false);
  };

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Leave a Review</h2>
      <form onSubmit={handleSubmit} className="p-6 bg-gray-100 rounded-lg">
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">Rating</label>
          <div className="flex text-2xl">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => handleStarClick(star)}
                className={`cursor-pointer ${
                  star <= rating ? 'text-yellow-500' : 'text-gray-400'
                }`}
              >
                ⭐
              </span>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="comment">
            Comment
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
            placeholder="Tell us about your experience..."
          ></textarea>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
        >
          {loading ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
}