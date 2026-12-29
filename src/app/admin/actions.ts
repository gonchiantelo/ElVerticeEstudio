'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase-server'

async function requireProducer() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { supabase, authorized: false as const }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'productor') {
    return { supabase, authorized: false as const }
  }

  return { supabase, authorized: true as const }
}

export async function createClass(formData: FormData) {
  const title = ((formData.get('title') as string) || '').trim()
  const description = ((formData.get('description') as string) || '').trim()
  const video_url = ((formData.get('video_url') as string) || '').trim()
  const roadmap_stage = ((formData.get('roadmap_stage') as string) || 'Fundamentos').trim()
  const order = parseInt((formData.get('order') as string) || '1', 10)

  if (!title) {
    return { error: 'El título de la cápsula es obligatorio.' }
  }

  const { supabase, authorized } = await requireProducer()
  if (!authorized) return { error: 'No autorizado.' }

  const { error } = await supabase.from('classes').insert({
    title,
    description,
    video_url: video_url || null,
    roadmap_stage,
    order: Number.isNaN(order) ? 1 : order,
    is_published: true,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin')
  revalidatePath('/estudio')
  return { success: true }
}

export async function toggleClassPublished(id: string, nextPublished: boolean) {
  const { supabase, authorized } = await requireProducer()
  if (!authorized) return { error: 'No autorizado.' }

  const { error } = await supabase
    .from('classes')
    .update({ is_published: nextPublished })
    .eq('id', id)

  if (error) return { error: error.message }

  revalidatePath('/admin')
  revalidatePath('/estudio')
  return { success: true }
}

export async function deleteClass(id: string) {
  const { supabase, authorized } = await requireProducer()
  if (!authorized) return { error: 'No autorizado.' }

  const { error } = await supabase.from('classes').delete().eq('id', id)
  if (error) return { error: error.message }

  revalidatePath('/admin')
  revalidatePath('/estudio')
  return { success: true }
}

export async function updateBookingStatus(
  bookingId: string,
  status: 'pending' | 'confirmed' | 'canceled',
  studentId?: string | null
) {
  const { supabase, authorized } = await requireProducer()
  if (!authorized) return { error: 'No autorizado.' }

  const { error } = await supabase
    .from('mentorship_bookings')
    .update({ status })
    .eq('id', bookingId)

  if (error) return { error: error.message }

  if (studentId && (status === 'confirmed' || status === 'canceled')) {
    try {
      await supabase.from('notifications').insert({
        user_id: studentId,
        content:
          status === 'confirmed'
            ? 'Pato confirmó tu solicitud de sesión / estudio. Revisá tu cuenta o contacto.'
            : 'El estado de tu solicitud en el estudio fue actualizado.',
        is_read: false,
      })
    } catch {
      // No bloquear si la tabla notifications falla
    }
  }

  revalidatePath('/admin')
  revalidatePath('/perfil')
  return { success: true }
}
