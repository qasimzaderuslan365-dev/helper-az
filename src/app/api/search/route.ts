// src/app/api/search/route.ts
import { supabase } from '../../lib/supabase';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const profession = searchParams.get('profession');
  const location = searchParams.get('location');

  let query = supabase
    .from('profiles')
    .select('full_name, profession, bio, hourly_rate, rating_avg')
    .eq('role', 'professional');

  if (profession) {
    query = query.eq('profession', profession);
  }

  if (location) {
    // Supabase supports ilike (case-insensitive) for partial matching
    query = query.ilike('location', `%${location}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error('API Error fetching professionals:', error);
    return NextResponse.json({ error: 'Failed to fetch professionals' }, { status: 500 });
  }

  return NextResponse.json(data);
}