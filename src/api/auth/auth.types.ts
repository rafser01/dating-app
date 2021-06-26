export type SignInRequest = {
  username: string
  password: string
}

export type SignInResponse = {
  id: string
  accessToken: string
  accessTokenExpiresAt: string
  refreshToken: string
  refreshTokenExpiresAt: string
  tokenType: string
  userId: string
}
