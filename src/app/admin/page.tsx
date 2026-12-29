import { createClient } from '@/lib/supabase-server'
import AdminClient, { type AdminBooking, type AdminClass } from './AdminClient'

export default async function AdminPage() {
  const supabase = await createClient()

  let bookings: AdminBooking[] = []
  let classes: AdminClass[] = []

  try {
    const { data: bData } = await supabase
      .from('mentorship_bookings')
      .select('id, student_id, scheduled_at, status, notes')
      .order('scheduled_at', { ascending: false })

    if (bData) {
      bookings = bData.map((b) => ({
        id: String(b.id),
        student_id: b.student_id ?? null,
        scheduled_at: b.scheduled_at ?? null,
        status: b.status || 'pending',
        notes: b.notes ?? null,
      }))
    }
  } catch {
    bookings = []
  }

  try {
    const { data: cData } = await supabase
      .from('classes')
      .select('id, title, description, video_url, roadmap_stage, order, is_published')
      .order('order', { ascending: true })

    if (cData) {
      classes = cData.map((c) => ({
        id: String(c.id),
        title: c.title,
        description: c.description ?? null,
        video_url: c.video_url ?? null,
        roadmap_stage: c.roadmap_stage ?? null,
        order: c.order ?? 1,
        is_published: c.is_published ?? true,
      }))
    }
  } catch {
    classes = []
  }

  return <AdminClient bookings={bookings} classes={classes} />
}
