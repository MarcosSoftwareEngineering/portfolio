import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yxfchcvxkafikavnqlna.supabase.co'
const supabaseKey = 'SUA_ANON_KEY_AQUI'

export const supabase = createClient(supabaseUrl, supabaseKey)