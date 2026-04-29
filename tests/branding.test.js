import { describe, it, expect } from 'vitest'
import supabase from '../supabaseClient/supabaseClient.js'

describe('Branding Table', () => {

  it('should fetch all branding records', async () => {
    const { data, error } = await supabase
      .from('branding')
      .select('*')
      .limit(10)

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
  })

  it('should fetch branding with specific columns', async () => {
    const { data, error } = await supabase
      .from('branding')
      .select('id, doctor_id, app_name, primary_color')
      .limit(1)

    expect(error).toBeNull()
    if (data?.length > 0) {
      expect(data[0]).toHaveProperty('id')
      expect(data[0]).toHaveProperty('doctor_id')
    }
  })

  it('should fetch branding for a specific doctor', async () => {
    const { data: doctors, error: doctorError } = await supabase
      .from('doctors')
      .select('id')
      .limit(1)

    if (doctors?.length > 0) {
      const doctorId = doctors[0].id
      const { data, error } = await supabase
        .from('branding')
        .select('*')
        .eq('doctor_id', doctorId)

      expect(error).toBeNull()
      expect(data).toBeInstanceOf(Array)
      if (data?.length > 0) {
        expect(data[0].doctor_id).toBe(doctorId)
      }
    }
  })

  it('should fetch branding with color preferences', async () => {
    const { data, error } = await supabase
      .from('branding')
      .select('id, primary_color, secondary_color')
      .limit(5)

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
    if (data?.length > 0) {
      data.forEach((brand) => {
        if (brand.primary_color) {
          expect(brand.primary_color).toMatch(/^#[0-9A-Fa-f]{6}$|^#[0-9A-Fa-f]{3}$/)
        }
      })
    }
  })

  it('should fetch branding with logos and welcome message', async () => {
    const { data, error } = await supabase
      .from('branding')
      .select('id, app_name, logo_url, welcome_message')
      .limit(5)

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
  })

})
