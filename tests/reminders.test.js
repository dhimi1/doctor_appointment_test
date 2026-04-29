import { describe, it, expect } from 'vitest'
import supabase from '../supabaseClient/supabaseClient.js'

describe('Reminders Table', () => {

  it('should fetch all reminders', async () => {
    const { data, error } = await supabase
      .from('reminders')
      .select('*')

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
  })

  it('should fetch reminders with specific columns', async () => {
    const { data, error } = await supabase
      .from('reminders')
      .select('id, patient_id, doctor_id, status, sent_at')
      .limit(1)

    expect(error).toBeNull()
    if (data?.length > 0) {
      expect(data[0]).toHaveProperty('id')
      expect(data[0]).toHaveProperty('patient_id')
    }
  })

  it('should fetch reminders filtered by status', async () => {
    const { data, error } = await supabase
      .from('reminders')
      .select('*')
      .eq('status', 'pending')
      .limit(5)

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
    if (data?.length > 0) {
      data.forEach((reminder) => {
        expect(reminder.status).toBe('pending')
      })
    }
  })

  it('should fetch reminders for a specific patient', async () => {
    const { data: patients, error: patientError } = await supabase
      .from('patients')
      .select('id')
      .limit(1)

    if (patients?.length > 0) {
      const patientId = patients[0].id
      const { data, error } = await supabase
        .from('reminders')
        .select('*')
        .eq('patient_id', patientId)

      expect(error).toBeNull()
      expect(data).toBeInstanceOf(Array)
      if (data?.length > 0) {
        data.forEach((reminder) => {
          expect(reminder.patient_id).toBe(patientId)
        })
      }
    }
  })

  it('should fetch reminders ordered by creation date', async () => {
    const { data, error } = await supabase
      .from('reminders')
      .select('id, created_at')
      .order('created_at', { ascending: false })
      .limit(5)

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
  })

})
