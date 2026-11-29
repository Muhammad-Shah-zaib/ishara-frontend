/** A user as the API returns it (`UserOut` in the backend). */
export type Role = 'admin' | 'user'

export interface Profile {
  display_name: string
  avatar_url: string | null
}

export interface User {
  id: string
  email: string
  role: Role
  email_verified: boolean
  created_at: string
  profile: Profile
}
