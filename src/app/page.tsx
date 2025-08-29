'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from './lib/supabase';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      // Check if profile is complete
      const { data: profile } = await supabase
        .from('profiles')
        .select('profession')
        .eq('user_id', user.id)
        .single();

      if (!profile?.profession) {
        router.push('/profile-setup');
      } else {
        router.push('/dashboard');
      }
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <div className="w-full max-w-4xl px-4 py-12 text-center">
        {/* Headline */}
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
          Find Trusted <span className="text-blue-600">Professionals</span> in Azerbaijan
        </h1>
        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Connect with skilled plumbers, cleaners, electricians, and more for your home and business needs.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mx-auto mt-10 max-w-2xl">
          <div className="flex rounded-lg shadow-sm">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What service do you need? (e.g., Plumber, Cleaner)"
              className="block w-full rounded-l-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="rounded-r-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Search
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}