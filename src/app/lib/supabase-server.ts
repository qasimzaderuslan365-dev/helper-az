import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

// This function creates a Supabase client with admin-level privileges.
// It is intended for use in server-side functions and pages that
// need to bypass Row Level Security (RLS) to fetch public data.
export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!, // Use the powerful service role key
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );
}
