'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase-server'

function sanitizeNextPath(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) {
    return '/cadena'
  }
  return raw
}

export async function login(formData: FormData) {
  const supabase = await createClient()
  const email = (formData.get('email') as string)?.trim()
  const password = formData.get('password') as string
  const nextPath = sanitizeNextPath(formData.get('next') as string | null)

  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    redirect('/login?error=' + encodeURIComponent('Email o contraseña incorrectos.'))
  }

  revalidatePath('/', 'layout')
  redirect(nextPath)
}

export async function signup(formData: FormData) {
  const supabase = await createClient()
  const email = (formData.get('email') as string)?.trim()
  const password = formData.get('password') as string
  const name = (formData.get('name') as string)?.trim()
  const nextPath = sanitizeNextPath(formData.get('next') as string | null)

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: name },
    },
  })

  if (error) {
    redirect('/register?error=' + encodeURIComponent(error.message))
  }

  // Guardamos el nombre de forma no bloqueante (sin exigir DNI ni onboarding obligatorio)
  if (data.user && name) {
    try {
      await supabase
        .from('profiles')
        .update({ display_name: name, onboarding_completed: true })
        .eq('id', data.user.id)
    } catch {
      // No bloquear si el esquema usa otra columna de nombre
    }
  }

  revalidatePath('/', 'layout')
  redirect(nextPath)
}
