export interface WaitlistEntry {
  id?: string
  name: string
  email: string
  country: string
  pain_point: string
  willingness: string
  created_at?: string
}

export interface FormState {
  name: string
  email: string
  country: string
  pain_point: string
  willingness: string
}
