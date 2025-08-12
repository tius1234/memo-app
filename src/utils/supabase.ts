import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database.types'

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://eddjcizpfebcxsafajkx.supabase.co'
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVkZGpjaXpwZmViY3hzYWZhamt4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NjAyMzAsImV4cCI6MjA3MDUzNjIzMH0.dJVxyyCQOzneerIyXcgYVCvrj4TkH2Ox8F4TSR9mY_s'

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// 데이터베이스 테이블의 타입 정의
export type DatabaseMemo = Database['public']['Tables']['memos']['Row']
