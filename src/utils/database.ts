import { supabase, DatabaseMemo } from './supabase'
import { Memo, MemoFormData } from '@/types/memo'

// 데이터베이스 메모를 앱 메모 타입으로 변환
const mapDatabaseMemoToMemo = (dbMemo: DatabaseMemo): Memo => ({
  id: dbMemo.id,
  title: dbMemo.title,
  content: dbMemo.content,
  category: dbMemo.category,
  tags: dbMemo.tags || [],
  createdAt: dbMemo.created_at || new Date().toISOString(),
  updatedAt: dbMemo.updated_at || new Date().toISOString(),
})

// 앱 메모를 데이터베이스 삽입용 형태로 변환
const mapMemoFormDataToDatabase = (formData: MemoFormData) => ({
  title: formData.title,
  content: formData.content,
  category: formData.category,
  tags: formData.tags,
})

export const databaseUtils = {
  // 모든 메모 가져오기
  getMemos: async (): Promise<Memo[]> => {
    try {
      const { data, error } = await supabase
        .from('memos')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching memos:', error)
        throw error
      }

      return data ? data.map(mapDatabaseMemoToMemo) : []
    } catch (error) {
      console.error('Error loading memos from database:', error)
      throw error
    }
  },

  // 메모 추가
  addMemo: async (formData: MemoFormData): Promise<Memo> => {
    try {
      const { data, error } = await supabase
        .from('memos')
        .insert([mapMemoFormDataToDatabase(formData)])
        .select()
        .single()

      if (error) {
        console.error('Error adding memo:', error)
        throw error
      }

      return mapDatabaseMemoToMemo(data)
    } catch (error) {
      console.error('Error adding memo to database:', error)
      throw error
    }
  },

  // 메모 업데이트
  updateMemo: async (id: string, formData: MemoFormData): Promise<Memo> => {
    try {
      const { data, error } = await supabase
        .from('memos')
        .update(mapMemoFormDataToDatabase(formData))
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error('Error updating memo:', error)
        throw error
      }

      return mapDatabaseMemoToMemo(data)
    } catch (error) {
      console.error('Error updating memo in database:', error)
      throw error
    }
  },

  // 메모 삭제
  deleteMemo: async (id: string): Promise<void> => {
    try {
      const { error } = await supabase.from('memos').delete().eq('id', id)

      if (error) {
        console.error('Error deleting memo:', error)
        throw error
      }
    } catch (error) {
      console.error('Error deleting memo from database:', error)
      throw error
    }
  },

  // 메모 검색
  searchMemos: async (query: string): Promise<Memo[]> => {
    try {
      const { data, error } = await supabase
        .from('memos')
        .select('*')
        .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error searching memos:', error)
        throw error
      }

      return data ? data.map(mapDatabaseMemoToMemo) : []
    } catch (error) {
      console.error('Error searching memos in database:', error)
      throw error
    }
  },

  // 카테고리별 메모 필터링
  getMemosByCategory: async (category: string): Promise<Memo[]> => {
    try {
      let query = supabase
        .from('memos')
        .select('*')
        .order('created_at', { ascending: false })

      if (category !== 'all') {
        query = query.eq('category', category)
      }

      const { data, error } = await query

      if (error) {
        console.error('Error filtering memos by category:', error)
        throw error
      }

      return data ? data.map(mapDatabaseMemoToMemo) : []
    } catch (error) {
      console.error('Error filtering memos by category in database:', error)
      throw error
    }
  },

  // 특정 메모 가져오기
  getMemoById: async (id: string): Promise<Memo | null> => {
    try {
      const { data, error } = await supabase
        .from('memos')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        if (error.code === 'PGRST116') {
          // No rows returned
          return null
        }
        console.error('Error fetching memo by id:', error)
        throw error
      }

      return data ? mapDatabaseMemoToMemo(data) : null
    } catch (error) {
      console.error('Error fetching memo by id from database:', error)
      throw error
    }
  },

  // 모든 메모 삭제
  clearMemos: async (): Promise<void> => {
    try {
      const { error } = await supabase
        .from('memos')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000') // 모든 레코드를 삭제하기 위한 조건

      if (error) {
        console.error('Error clearing memos:', error)
        throw error
      }
    } catch (error) {
      console.error('Error clearing memos from database:', error)
      throw error
    }
  },
}
