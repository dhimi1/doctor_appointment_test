import { describe, it, expect } from 'vitest'
import supabase from '../supabaseClient/supabaseClient.js'

describe('Patients Table', () => {

  it('should fetch all patients', async () => {
    const { data, error } = await supabase
      .from('patients')
      .select('*')

    expect(error).toBeNull()
    expect(data).toBeInstanceOf(Array)
  })

  it('should insert a new patient', async ({ skip }) => {
    const { data: existingPatients, error: existingPatientsError } = await supabase
      .from('patients')
      .select('doctor_id')
      .limit(1)

    expect(existingPatientsError).toBeNull()

    const { data: doctors, error: doctorError } = await supabase
      .from('doctors')
      .select('id')
      .limit(1)

    expect(doctorError).toBeNull()

    const doctorId = existingPatients?.[0]?.doctor_id ?? doctors?.[0]?.id

    if (!doctorId) {
      skip('Requires at least one accessible doctor record; the current public client cannot create doctors because of row-level security.')
    }

    const patientPayload = {
      full_name: 'Test Patient',
      email: `test-${Date.now()}@example.com`,
      phone: `555${Date.now().toString().slice(-7)}`,
      doctor_id: doctorId,
    }

    const { data, error } = await supabase
      .from('patients')
      .insert([patientPayload])
      .select()

    expect(error).toBeNull()
    expect(data?.[0]).toHaveProperty('id')
    expect(data?.[0].full_name).toBe(patientPayload.full_name)

    await supabase
      .from('patients')
      .delete()
      .eq('id', data[0].id)
  })

})