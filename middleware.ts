import { auth } from '@/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const role = req.auth?.user?.role
  const path = req.nextUrl.pathname

  const isAuthPage = path === '/login' || path === '/register' || path === '/forgot-password' || path === '/reset-password'
  const isAccountPage = path.startsWith('/account')
  const isAdminPage = path.startsWith('/admin')

  // user yang sudah login tidak perlu ke halaman login/register
  if (isAuthPage && isLoggedIn) {
    const dest = role === 'admin' ? '/admin' : '/'
    return NextResponse.redirect(new URL(dest, req.url))
  }

  // halaman akun harus login
  if (isAccountPage && !isLoggedIn) {
    const loginUrl = new URL('/login', req.url)
    loginUrl.searchParams.set('callbackUrl', path)
    return NextResponse.redirect(loginUrl)
  }

  // halaman admin harus login sebagai admin
  if (isAdminPage) {
    if (!isLoggedIn) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('callbackUrl', path)
      return NextResponse.redirect(loginUrl)
    }
    if (role !== 'admin') {
      return NextResponse.redirect(new URL('/account', req.url))
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/login', '/register', '/forgot-password', '/reset-password', '/account/:path*', '/admin/:path*'],
}
