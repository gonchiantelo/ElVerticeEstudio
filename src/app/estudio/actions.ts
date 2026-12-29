'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase-server'

export type BookingActionResult = {
  ok: boolean
  savedInDb: boolean
  requiresAuthForDb?: boolean
  error?: string
  summaryText?: string
}

export async function submitStudioBooking(formData: FormData): Promise<BookingActionResult> {
  const serviceTitle = ((formData.get('service') as string) || 'Sesión 1 a 1').trim()
  const name = ((formData.get('name') as string) || '').trim()
  const contact = ((formData.get('contact') as string) || '').trim()
  const preferredTime = ((formData.get('preferred_time') as string) || '').trim()
  const demoUrl = ((formData.get('demo_url') as string) || '').trim()
  const message = ((formData.get('message') as string) || '').trim()

  if (!name || !contact || !message) {
    return {
      ok: false,
      savedInDb: false,
      error: 'Completá tu nombre, un medio de contacto (WhatsApp o email) y qué necesitás trabajar.',
    }
  }

  const lines = [
    `[${serviceTitle}]`,
    `Nombre: ${name}`,
    `Contacto: ${contact}`,
    preferredTime ? `Disponibilidad sugerida: ${preferredTime}` : null,
    demoUrl ? `Maqueta / Referencia: ${demoUrl}` : null,
    `Detalle: ${message}`,
  ].filter(Boolean)

  const summaryText = lines.join('\n')

  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      // Visitante sin sesión: devolvemos el resumen listo para enviar directo por WhatsApp o iniciar sesión
      return {
        ok: true,
        savedInDb: false,
        requiresAuthForDb: true,
        summaryText,
      }
    }

    // Buscar si existe un perfil con rol 'productor' para asociar mentor_id (si aplica)
    let mentorId: string | null = null
    try {
      const { data: producer } = await supabase
        .from('profiles')
        .select('id')
        .eq('role', 'productor')
        .limit(1)
        .maybeSingle()
      mentorId = producer?.id ?? null
    } catch {
      mentorId = null
    }

    const insertPayload: Record<string, unknown> = {
      student_id: user.id,
      status: 'pending',
      scheduled_at: new Date().toISOString(),
      notes: summaryText,
    }
    if (mentorId) {
      insertPayload.mentor_id = mentorId
    }

    const { error } = await supabase.from('mentorship_bookings').insert(insertPayload)

    if (error) {
      console.error('[submitStudioBooking] Error insertando en mentorship_bookings:', error.message)
      return {
        ok: true,
        savedInDb: false,
        summaryText,
      }
    }

    // Notificar al productor si la tabla notifications lo permite
    if (mentorId) {
      try {
        await supabase.from('notifications').insert({
          user_id: mentorId,
          content: `Nueva solicitud de ${name}: ${serviceTitle}`,
          is_read: false,
        })
      } catch {
        // Opcional, no bloquea la reserva
      }
    }

    revalidatePath('/perfil')
    revalidatePath('/admin')

    return {
      ok: true,
      savedInDb: true,
      summaryText,
    }
  } catch {
    return {
      ok: true,
      savedInDb: false,
      summaryText,
    }
  }
}
