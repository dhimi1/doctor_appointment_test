import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()

const supabase = createClient(
  process.env.supabase_url,
  process.env.supabase_key
)

export default supabase