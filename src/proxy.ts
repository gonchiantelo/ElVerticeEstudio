import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname

  // 1. Redirecciones limpias de rutas heredadas hacia la nueva arquitectura minimalista
  if (path === '/app' || path === '/app/manual') {
    return NextResponse.redirect(new URL('/cadena', request.url))
  }
  if (path === '/app/clases' || path === '/app/noticias') {
    return NextResponse.redirect(new URL('/estudio', request.url))
  }
  if (path === '/app/perfil' || path === '/app/profile' || path === '/app/onboarding') {
    return NextResponse.redirect(new URL('/perfil', request.url))
  }

  let supabaseResponse = NextResponse.next({ request })

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!supabaseUrl || !supabaseAnonKey) {
    return supabaseResponse
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        supabaseResponse = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        )
      },
    },
  })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isAuthRoute = path.startsWith('/login') || path.startsWith('/register')
  const isProfileRoute = path.startsWith('/perfil')
  const isAdminRoute = path.startsWith('/admin')

  // 2. Modelo Freemium liviano:
  // '/', '/cadena' y '/estudio' son 100% públicos sin login ni pedido de DNI.
  // Solo '/perfil' y '/admin' requieren sesión activa.
  if (!user && (isProfileRoute || isAdminRoute)) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('next', path)
    return NextResponse.redirect(loginUrl)
  }

  // 3. Proteger '/admin' exclusivamente para el rol 'productor' (Pato / Admin)
  if (user && isAdminRoute) {
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profile?.role !== 'productor') {
        return NextResponse.redirect(new URL('/estudio', request.url))
      }
    } catch {
      return NextResponse.redirect(new URL('/estudio', request.url))
    }
  }

  // 4. Si ya tiene sesión e intenta ir a /login o /register, llevarlo a /cadena
  if (user && isAuthRoute) {
    return NextResponse.redirect(new URL('/cadena', request.url))
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
