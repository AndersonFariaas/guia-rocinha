import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const chavePublicavel = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** Cliente do Supabase. Vale null quando as variáveis de ambiente não estão configuradas. */
export const supabase = url && chavePublicavel ? createClient(url, chavePublicavel) : null
