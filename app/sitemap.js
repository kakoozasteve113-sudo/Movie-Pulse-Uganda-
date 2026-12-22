import { createClient } from '@supabase/supabase-js'
import { SITE } from '@/lib/util'
export const revalidate = 3600
export default async function sitemap() {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  const { data = [] } = await db.from('movies').select('slug,created_at')
  return [{ url: SITE, changeFrequency: 'daily', priority: 1 },
    ...data.map((m) => ({ url: `${SITE}/movies/${m.slug}`, lastModified: m.created_at, priority: 0.8 }))]
}
