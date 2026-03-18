export interface SessionData {
  sub: string
  jti: string
  "user.username": string
  "user.fullname": string
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string
  code: string
  "user.timezone": string
  iss: string
  aud: string
  iat: number
  exp: number

  accessToken?: string
  expires_in?: number

  userId?: number
  roleId?: number
  roleName?: string
  email?: string
  mobileNo?: string
}
