import { describe, it, expect } from 'vitest'
import supabase from '../supabaseClient/supabaseClient.js'

describe('Doctors Table', () => {

  it('should fetch all doctors', async () => {
    const { data, error } = await supabase
      .from('doctors')
      .select('*')

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
  })

  it('should fetch doctors with select specific columns', async () => {
    const { data, error } = await supabase
      .from('doctors')
      .select('id, name, email, specialty')
      .limit(1)

    expect(error).toBeNull()
    if (data?.length > 0) {
      expect(data[0]).toHaveProperty('id')
      expect(data[0]).toHaveProperty('name')
      expect(data[0]).toHaveProperty('email')
    }
  })

  it('should search doctors by name', async () => {
    const { data: allDoctors, error: allError } = await supabase
      .from('doctors')
      .select('name')
      .limit(1)

    if (allDoctors?.length > 0 && allDoctors[0].name) {
      const searchTerm = allDoctors[0].name.substring(0, 3)
      const { data, error } = await supabase
        .from('doctors')
        .select('*')
        .ilike('name', `%${searchTerm}%`)

      expect(error).toBeNull()
      expect(data).toBeInstanceOf(Array)
    }
  })

  it('should fetch doctors sorted by name', async () => {
    const { data, error } = await supabase
      .from('doctors')
      .select('name')
      .order('name', { ascending: true })
      .limit(5)

    expect(error).toBeNull()
    if (data?.length > 1) {
      for (let i = 1; i < data.length; i++) {
        expect(data[i].name.localeCompare(data[i - 1].name)).toBeGreaterThanOrEqual(0)
      }
    }
  })

})
