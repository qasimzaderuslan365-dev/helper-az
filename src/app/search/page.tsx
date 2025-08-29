'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { professionOptions } from '../lib/professions';
import { supabase } from '../lib/supabase';

interface Professional {
  full_name: string;
  profession: string;
  bio: string;
  hourly_rate: number | null;
  rating_avg: number;
}

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [profession, setProfession] = useState(searchParams.get('profession') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handleSearch = useCallback(async () => {
    setLoading(true);
    setError('');

    const newSearchParams = new URLSearchParams();
    if (profession) newSearchParams.set('profession', profession);
    if (location) newSearchParams.set('location', location);

    const queryString = newSearchParams.toString();
    router.push(`/search?${queryString}`);

    try {
      const response = await fetch(`/api/search?${queryString}`);
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setProfessionals(data);
    } catch (err) {
      setError('Failed to load professionals. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [profession, location, router]);

  useEffect(() => {
    handleSearch();
  }, [searchParams, handleSearch]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Find a Professional</h1>

        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 flex flex-col md:flex-row gap-4">
          <select
            value={profession}
            onChange={(e) => setProfession(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Professions</option>
            {professionOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label.en}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Search by location"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Search
          </button>
        </div>

        {/* Professional Listings */}
        {loading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : professionals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {professionals.map((pro, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800">{pro.full_name}</h2>
                <p className="text-sm text-blue-600 font-semibold mt-1">{pro.profession}</p>
                <p className="text-gray-600 mt-2">{pro.bio}</p>
                <div className="flex items-center gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <span className="font-semibold">{pro.rating_avg || 'No ratings'}</span> ⭐
                  </div>
                  <div className="text-gray-700">
                    <span className="font-bold">{pro.hourly_rate || 'N/A'}</span> AZN/hr
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="col-span-full text-center text-gray-500 text-lg">
            No professionals found. Try a different search.
          </p>
        )}
      </div>
    </div>
  );
}