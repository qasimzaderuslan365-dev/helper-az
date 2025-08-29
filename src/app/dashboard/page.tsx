// src/app/dashboard/page.tsx
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import DashboardContent from '@/components/DashboardContent';
import { Database } from '@/lib/database.types';

// These interfaces are defined to ensure type safety for our data models.
interface Profile {
  full_name: string | null;
  profession: string | null;
  hourly_rate: number | null;
  rating_avg: number;
  role: 'customer' | 'professional';
}

interface Job {
  id: string;
  created_at: string;
  professional_id: string;
  professional_profiles: {
    full_name: string | null;
    profession: string | null;
  };
  has_reviewed: boolean;
  status: string;
}

// This function fetches the logged-in user's profile and completed jobs on the server.
async function getProfileAndJobs() {
  const supabase = createServerComponentClient<Database>({ cookies });

  // Authenticate the user and get their session.
  const {
    data: { session },
  } = await supabase.auth.getSession();

  // If there's no session, redirect to the login page.
  if (!session) {
    redirect('/auth/signin');
  }

  // Fetch the user's profile data.
  const { data: profileData, error: profileError } = await supabase
    .from('profiles')
    .select('full_name, profession, hourly_rate, rating_avg, role')
    .eq('user_id', session.user.id)
    .single();

  // Handle errors or missing profile data by redirecting to profile setup.
  if (profileError || !profileData) {
    console.error('Error fetching profile:', profileError);
    redirect('/profile-setup');
  }

  // Fetch all completed jobs for the authenticated user.
  const { data: jobs, error: jobsError } = await supabase
    .from('jobs')
    .select(
      'id, created_at, professional_id, status, has_reviewed, professional_profiles:professional_id(full_name, profession)'
    )
    .eq('customer_id', session.user.id)
    .eq('status', 'completed')
    .order('created_at', { ascending: false });

  if (jobsError) {
    console.error('Error fetching jobs:', jobsError);
    // Return the profile and an empty array for jobs if there's an error.
    return { profile: profileData, jobs: [] };
  }

  return { profile: profileData, jobs: jobs };
}

export default async function DashboardPage() {
  const { profile, jobs } = await getProfileAndJobs();

  // Pass the fetched data down to the Client Component for rendering.
  return <DashboardContent profile={profile} jobs={jobs} />;
}
