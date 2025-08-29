// src/app/professionals/[id]/page.tsx
import { notFound } from 'next/navigation';
import { createSupabaseServerClient } from '@/app/lib/supabase-server';

interface Props {
  params: {
    id: string;
  };
}

interface Professional {
  full_name: string;
  bio: string;
  profession: string;
  hourly_rate: number | null;
  rating_avg: number | null;
}

interface Review {
  id: string;
  created_at: string;
  comment: string | null;
  rating: number;
  customer_id: string;
  profiles: {
    full_name: string;
  }[];
}

async function getProfessionalAndReviews(id: string) {
  try {
    const supabase = await createSupabaseServerClient();

    const { data: professional, error: proError } = await supabase
      .from('profiles')
      .select('full_name, bio, profession, hourly_rate, rating_avg')
      .eq('user_id', id)
      .single();

    if (proError || !professional) {
      return { professional: null, reviews: [] };
    }

    const { data: reviews, error: reviewError } = await supabase
      .from('reviews')
      .select('id, created_at, comment, rating, profiles(full_name)')
      .eq('professional_id', id)
      .order('created_at', { ascending: false });

    if (reviewError) {
      console.error('Error fetching reviews:', reviewError);
    }

    return { professional, reviews: reviews || [] };
  } catch (err) {
    console.error('An unexpected error occurred in getProfessionalAndReviews:', err);
    return { professional: null, reviews: [] };
  }
}

export default async function ProfessionalProfilePage({ params }: Props) {
  const { professional, reviews } = await getProfessionalAndReviews(params.id);

  if (!professional) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 mb-4 flex items-center justify-center text-4xl font-bold text-gray-500">
            {professional.full_name.charAt(0)}
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{professional.full_name}</h1>
          <p className="text-xl text-blue-600 mt-2">{professional.profession}</p>
        </div>

        <div className="border-t border-gray-200 pt-6 space-y-6">
          <p className="text-gray-600 text-lg leading-relaxed">{professional.bio}</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center border-t border-b py-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-500 uppercase">Hourly Rate</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {professional.hourly_rate ? `${professional.hourly_rate} AZN/hr` : 'Not set'}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-500 uppercase">Average Rating</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {professional.rating_avg !== null ? `${professional.rating_avg.toFixed(1)} ⭐` : 'No ratings yet'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Reviews</h2>
          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="bg-gray-100 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-semibold">{review.profiles[0]?.full_name}</p>
                    <p className="text-sm text-gray-500">{new Date(review.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-500">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 bg-gray-100 rounded-lg text-center">
              <p className="text-gray-500">No reviews yet.</p>
            </div>
          )}
        </div>

        <div className="mt-8">
          <p className="text-gray-500 text-center">
            Reviews can only be left from your dashboard after a completed job.
          </p>
        </div>

      </div>
    </div>
  );
}
