import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: any) {
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: any) {
          response.cookies.set({
            name,
            value: '',
            maxAge: 0,
            ...options,
          })
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // If user is not signed in and trying to access protected routes, redirect to signin
  if (!user && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/auth/signin', request.url))
  }

  // If user is signed in
  if (user) {
    // Check if profile is complete
    const { data: profile } = await supabase
      .from('profiles')
      .select('profession')
      .eq('user_id', user.id)
      .single()

    const hasCompleteProfile = profile?.profession !== null

    // Redirect to profile setup if profile is incomplete and not already there
    if (!hasCompleteProfile && request.nextUrl.pathname !== '/profile-setup') {
      return NextResponse.redirect(new URL('/profile-setup', request.url))
    }

    // Redirect to dashboard if profile is complete and trying to access auth or setup
    if (hasCompleteProfile && 
        (request.nextUrl.pathname.startsWith('/auth') || 
         request.nextUrl.pathname === '/profile-setup')) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  return response
}

export const config = {
  matcher: ['/dashboard/:path*', '/auth/:path*', '/profile-setup'],
}