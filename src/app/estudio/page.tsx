import { createClient } from '@/lib/supabase-server'
import EstudioClient, { type CapsuleItem } from './EstudioClient'

const STARTER_CAPSULES: CapsuleItem[] = [
  {
    id: 'seed-1',
    title: 'Cómo preparar tu sesión antes de poner el primer plugin (Gain Staging)',
    description:
      'Por qué tus canciones saturan al exportar y cómo dejar el beat y la voz con el margen exacto de volumen.',
    video_url: null,
    roadmap_stage: 'Fundamentos',
    isSample: true,
  },
  {
    id: 'seed-2',
    title: 'Voz al frente sin pelear con el Beat: Compresión y EQ complementario',
    description:
      'El paso a paso para limpiar la opacidad de un cuarto casero y lograr que la letra se entienda de principio a fin.',
    video_url: null,
    roadmap_stage: 'Mezcla',
    isSample: true,
  },
  {
    id: 'seed-3',
    title: 'Qué pasa realmente en el Canal Máster: Glue, Graves en Mono y Limitador',
    description:
      'Cómo unir la voz con la pista instrumental y llegar a un volumen competitivo en Spotify y YouTube sin romper el sonido.',
    video_url: null,
    roadmap_stage: 'Mastering',
    isSample: true,
  },
]

export default async function EstudioPage() {
  let capsules: CapsuleItem[] = []
  let initialUser = { isLogged: false, name: '', email: '', phone: '' }

  try {
    const supabase = await createClient()

    // 1. Leer cápsulas reales publicadas desde el Panel de Pato
    const { data: dbClasses } = await supabase
      .from('classes')
      .select('id, title, description, video_url, roadmap_stage, order, is_published')
      .eq('is_published', true)
      .order('order', { ascending: true })

    if (dbClasses && dbClasses.length > 0) {
      capsules = dbClasses.map((c) => ({
        id: String(c.id),
        title: c.title,
        description: c.description,
        video_url: c.video_url,
        roadmap_stage: c.roadmap_stage,
      }))
    }

    // 2. Si el usuario inició sesión, precargar sus datos para evitarle escribir de más
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user) {
      initialUser.isLogged = true
      initialUser.email = user.email || ''

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (profile) {
        initialUser.name = profile.full_name || profile.name || profile.display_name || ''
        initialUser.phone = profile.phone_number || ''
      }
    }
  } catch {
    // Fallback defensivo si Supabase no responde o RLS restringe lectura anónima
  }

  const finalCapsules = capsules.length > 0 ? capsules : STARTER_CAPSULES

  return <EstudioClient capsules={finalCapsules} initialUser={initialUser} />
}
