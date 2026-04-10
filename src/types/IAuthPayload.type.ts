export interface IAuthPayload {
  name: string
  email: string
  telephone: string
  role: 'admin' | 'user'
  business_id?: string
  partner_id?: string
  partner_url_logo?: string
}