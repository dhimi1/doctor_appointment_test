import { describe, it, expect } from 'vitest'
import supabase from '../supabaseClient/supabaseClient.js'

describe('Appointments Table', () => {

  it('should fetch all appointments', async () => {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .limit(10)

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
  })

  it('should fetch appointments with specific columns', async () => {
    const { data, error } = await supabase
      .from('appointments')
      .select('id, patient_id, doctor_id, start_time, status')
      .limit(5)

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
  })

  it('should fetch appointments for a specific patient', async () => {
    const { data: patients, error: patientError } = await supabase
      .from('patients')
      .select('id')
      .limit(1)

    if (patients?.length > 0) {
      const patientId = patients[0].id
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .eq('patient_id', patientId)

      expect(error).toBeNull()
      expect(data).toBeInstanceOf(Array)
      if (data?.length > 0) {
        data.forEach((apt) => {
          expect(apt.patient_id).toBe(patientId)
        })
      }
    }
  })

  it('should fetch appointments for a specific doctor', async () => {
    const { data: doctors, error: doctorError } = await supabase
      .from('doctors')
      .select('id')
      .limit(1)

    if (doctors?.length > 0) {
      const doctorId = doctors[0].id
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .eq('doctor_id', doctorId)

      expect(error).toBeNull()
      expect(data).toBeInstanceOf(Array)
      if (data?.length > 0) {
        data.forEach((apt) => {
          expect(apt.doctor_id).toBe(doctorId)
        })
      }
    }
  })

  it('should fetch appointments with specific status', async () => {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('status', 'scheduled')
      .limit(5)

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
    if (data?.length > 0) {
      data.forEach((apt) => {
        if (apt.status) {
          expect(apt.status).toBe('scheduled')
        }
      })
    }
  })

  it('should fetch appointments ordered by start time', async () => {
    const { data, error } = await supabase
      .from('appointments')
      .select('id, start_time')
      .order('start_time', { ascending: true })
      .limit(5)

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
  })

})
