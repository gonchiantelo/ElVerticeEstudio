import { STUDIO_CONFIG } from '@/lib/studioConfig'
import EstudioClient from './EstudioClient'

export default function EstudioPage() {
  return <EstudioClient capsules={STUDIO_CONFIG.capsules} />
}
